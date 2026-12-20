# /// script
# requires-python = ">=3.11"
# dependencies = ["shapely==2.2.0", "numpy==2.5.5", "pyproj==3.8.0", "rasterio==1.5.2", "py-straight-skeleton==0.1.0", "scipy==1.17.1"]
# ///
"""Join roof outlines to the Curvelo street plan, Open Buildings and CNEFE.

Run offline after the Rust projection. See SOURCES.md for the input files.
Only geometry, height estimates and coarse building classes leave this step.
"""
import csv
import hashlib
import io
import json
import math
import shutil
import unicodedata
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
import rasterio
import shapely as geo
from pyproj import Transformer

from canopy import canopy
from roof_plans import plan_roofs
from sides import exposed_walls
from homes import home_fronts

RAW = Path(".handoff")
STAGE = Path("target/atlas")
OUTPUT = Path("public/city")
TILES = {
    "tile_V0OfBWLIf3A.tif": "d62572c566f239d32a50cf3b2d905429861be005eea70eb8ae58b527081f18d0",
    "tile_wF5zS9wytBY.tif": "78468b001329b6fea44f15f36d23eacc93bfab2d559c06860ec773ffc3326e5f",
}
INPUTS = {
    **TILES,
    "CHM-2110220221.tif": "27ec4b36915830c93ffb1059bbb46004a6f564ced9aeb9e644cbc4f5d80277c9",
    "curvelo.csv": "0b29e38bd12969800a15cbc24dd29fdf73930503b4cb52a7fc6841666781b3c0",
    "3120904_CURVELO.zip": "32328db433cc4894410beabe35b29f58fe06470840b88e56ea5075594f62a799",
}
# These have bespoke meshes and mapped outlines in streets.json. The archive
# and sports grounds include open space, so keep their individual roofs too.
LANDMARKS = {
    "w550186474", "w261098605", "w550181652", "w550183540", "w550184034",
    "w550184607", "w550312351", "w558565161", "w1535960596", "w1535960597", "w491352729",
}
MODEL_ROOFS = {11838, 5525, 8084, 13714, 5992}


def local(xy):
    return (xy - [-44.43, -18.755]) * [105450, -110700]


def polygon(cm):
    return geo.Polygon(np.asarray(cm) / 100)


def public_space(atlas):
    # Cut just the overlapping portion. A roof centre can be well outside
    # the carriageway while its long edge runs right across the traffic lane.
    space = [geo.LineString(np.asarray(line)/100).buffer(w/2 + 1.25, quad_segs=3)
             for w, line, *_ in atlas["roads"]]
    space.extend(polygon(ring).buffer(.5) for _, ring in atlas["parks"])
    space.extend(polygon(ring).buffer(.5) for _, kind, ring, *_ in atlas["plots"]
                 if kind in {"grass", "pitch", "swimming_pool", "playground", "fitness_station", "fountain"})
    space.extend(polygon(ring).buffer(1) for way, _, ring in atlas["sites"] if way in LANDMARKS)
    # Include projecting entrances, the auditorium, the two covered courts,
    # the bus bays and the municipal pitch (no individual OSM pitch here).
    space.extend([
        geo.box(108, -24, 163, 13), geo.box(106, 580, 165, 631),
        geo.box(66, 642, 120, 690), geo.box(235, 594, 300, 611),
        geo.box(235, 646, 251, 662), geo.box(148, -234, 165, -219),
    ])
    for way, kind, ring, *_ in atlas["plots"]:
        if way in {"w130159493", "w341330789", "w510224877"}:
            space.append(polygon(ring).buffer(13 if kind == "pitch" else 0))
    return geo.STRtree(space)


def candidates(roofs):
    ids, shapes = zip(*[(i, polygon(r)) for i, r in roofs])
    for i, poly in zip(ids, shapes):
        yield i, poly, False
    # At 0.844 the provider estimates 90% precision across S2 tile 00b.
    # Allow lower scores only with independent census AND temporal support.
    tree = geo.STRtree(shapes)
    with (RAW/"curvelo.csv").open() as src:
        rows = enumerate(csv.DictReader(src), 1)
        for line, row in sorted(rows, key=lambda pair: -float(pair[1]["confidence"])):
            score = float(row["confidence"])
            if score < .747 or float(row["area_in_meters"]) < 18:
                continue
            poly = geo.transform(geo.from_wkt(row["geometry"]), local)
            if not poly.is_valid or poly.interiors or poly.length > 400:
                continue
            neighbours = tree.query(poly, predicate="intersects")
            if not neighbours.size:
                yield -line, poly, False
                continue
            # Adjacent eaves often overlap by centimetres across datasets.
            # Keep only high-confidence, substantially independent outlines.
            if score < .844 or line == 9251:
                continue
            initial = poly.area
            for index in sorted(neighbours):
                poly = poly.difference(shapes[index].buffer(.22, join_style="mitre"))
                if poly.area < .85*initial:
                    break
            if poly.geom_type == "Polygon" and not poly.interiors and poly.area >= .85*initial:
                yield -line, poly, True


def clean(poly, mask):
    if not poly.is_valid:
        return None
    initial = poly.area
    for i in sorted(mask.query(poly, predicate="intersects")):
        poly = poly.difference(mask.geometries[i])
        if poly.is_empty:
            return None
    # Keep one source owner. Don't manufacture extra buildings from slivers
    # on the other side of a road, or bridge a hole with a solid roof.
    poly = max(geo.get_parts(poly), key=lambda p: p.area).simplify(.12)
    if poly.geom_type != "Polygon" or poly.interiors or poly.area < max(11, .5*initial) or poly.buffer(-.84).is_empty:
        return None
    poly = geo.set_precision(poly, .01)
    if poly.geom_type != "Polygon" or poly.is_empty or poly.interiors:
        return None
    return geo.orient_polygons(poly, exterior_cw=True)


def infill(kept, owners, mask):
    # Compare against final roofs. The raw Microsoft index also contains
    # detections discarded later as duplicates or street encroachments.
    index = geo.STRtree(kept)
    candidates = []
    with (RAW/"curvelo.csv").open() as stream:
        rows = enumerate(csv.DictReader(stream), 1)
        for line, row in sorted(rows, key=lambda p: -float(p[1]["confidence"])):
            score = float(row["confidence"])
            if -line in owners or line == 9251 or score < .747 or float(row["area_in_meters"]) < 28:
                continue
            poly = geo.transform(geo.from_wkt(row["geometry"]), local)
            if not poly.is_valid or poly.interiors or poly.length > 400:
                continue
            centre = poly.centroid
            minimum = poly.area * (.70 if score >= .844 else .85)
            for k in sorted(index.query(poly, predicate="intersects")):
                poly = poly.difference(kept[k].buffer(.22, join_style="mitre"))
                if poly.area < minimum:
                    break
            if poly.area < minimum or poly.geom_type != "Polygon" or poly.interiors:
                continue
            out = clean(poly, mask)
            if out is None or out.area < minimum or out.buffer(-1.5).is_empty or not out.contains(centre):
                continue
            if not index.query(out, predicate="intersects").size:
                candidates.append((-line, out))
    if not candidates:
        return
    shapes = [p for _, p in candidates]
    support, _ = census_use(kept + shapes, len(kept))
    accepted = []
    for (owner, poly), height, use in zip(candidates, heights(shapes), support[len(kept):]):
        if height and use and not any(poly.intersects(q) for q in accepted):
            accepted.append(poly)
            yield owner, poly, height


def heights(polys):
    # One metre centres inside each polygon. Collect across BOTH UTM tiles
    # before taking the median, so seams don't split a building in two.
    xs, zs, owners = [], [], []
    for i, poly in enumerate(polys):
        a, b, c, d = poly.bounds
        x, z = np.meshgrid(np.arange(math.floor(a), c)+.5, np.arange(math.floor(b), d)+.5)
        keep = geo.contains_xy(poly, x, z)
        xs.append(x[keep])
        zs.append(z[keep])
        owners.append(np.full(keep.sum(), i, np.int32))
    x, z, owner = map(np.concatenate, (xs, zs, owners))
    crs = Transformer.from_crs(4326, 32723, always_xy=True)
    u, v = crs.transform(x/105450-44.43, -18.755-z/110700)
    values = np.zeros(len(x), np.float32)
    for name in TILES:
        with rasterio.open(RAW/name) as src:
            assert src.crs.to_epsg() == 32723
            col, row = ~src.transform * (u, v)
            use = (col >= 0) & (col < src.width) & (row >= 0) & (row < src.height)
            c, r = col[use].astype(int), row[use].astype(int)
            window = ((r.min(), r.max()+1), (c.min(), c.max()+1))
            h, presence = src.read([2, 3], window=window)[:, r-r.min(), c-c.min()]
            values[use] = np.where((presence >= .4) & (h >= 2.5) & (h <= 100), h, 0)
    result = []
    for pixels in np.split(values, np.cumsum(np.bincount(owner, minlength=len(polys)))[:-1]):
        good = pixels[pixels > 0]
        result.append(round(float(np.median(good))*2) if len(good) >= max(6, len(pixels)*.35) else 0)
    return result


# Publish only broad street-level uses, never free text or addresses.
TRADES = {
    "bakery": ("PADARIA", "PANIFICADORA"),
    "pharmacy": ("DROGARIA", "FARMACIA"),
    "market": ("MERCEARIA", "MINIMERCADO", "MERCADINHO", "SUPERMERCADO", "SUPER MERCADO"),
    "fruit": ("SACOLAO", "HORTIFRUTI"),
    "meat": ("ACOUGUE", "CASA DE CARNES"),
    "hair": ("SALAO DE BELEZA", "SALAO DE CABELEIREIRO", "CABELEIREIRO", "BARBEARIA"),
    "fashion": ("LOJA DE ROUPA", "LOJA DE ROUPAS", "LOJA DE VESTUARIO", "LOJA DE CONFECCOES"),
    "optics": ("OTICA", "OPTICA"),
    "garage": ("MECANICA", "OFICINA MECANICA", "AUTO MECANICA"),
    "tyres": ("BORRACHARIA",),
    "bar": ("BAR", "BOTECO"),
    "food": ("LANCHONETE", "LANCHES"),
    "pizza": ("PIZZARIA",),
    "ice": ("SORVETERIA",),
    "dining": ("RESTAURANTE",),
    "paper": ("PAPELARIA",),
    "hotel": ("HOTEL",),
    "pet": ("PET SHOP", "PETSHOP"),
    "hardware": ("MATERIAL DE CONSTRUCAO", "MATERIAIS DE CONSTRUCAO"),
}


def upper(text):
    return " ".join(unicodedata.normalize("NFD", text or "").encode("ascii", "ignore").decode().upper().split())


def trade(description):
    text = upper(description) + " "
    for code, words in TRADES.items():
        if any(text.startswith(w + " ") for w in words):
            return code
    if text.startswith(("GARAGEM ", "GALPAO ", "DEPOSITO ", "SERRALHERIA ", "OFICINA ", "MARCENARIA ", "FABRICA ")):
        return "shutter"
    if text.startswith(("VAGO ", "VAZIO ")):
        return None
    if text.startswith(("ESTACIONAMENTO ", "SEM ", "BARRACA ")):
        return None
    return "shop"


def storefronts(poly, faces, names, points):
    # One point can support only one wall. Use the named road the outward
    # ray first reaches. Reject side and back walls and points past a corner.
    sides = {}
    coords = list(poly.exterior.coords)
    for edge, road in faces.items():
        wall = geo.LineString(coords[edge:edge+2])
        if wall.length >= 3 and names[road]:
            sides[edge] = wall, names[road]
    matches = defaultdict(list)
    for point, street, kind in points:
        choices = []
        for edge, (wall, name) in sides.items():
            if street != name or wall.distance(point) > 6:
                continue
            offset = wall.project(point)
            if 0 < offset < wall.length:
                choices.append((wall.distance(point), edge, offset))
        if choices:
            _, edge, offset = min(choices)
            matches[edge].append((round(offset*2), kind))
    # Quantize along the edge to half-metres. Combine coincident surveys,
    # suppress conflicting uses and require space for separate openings.
    result = []
    for edge, entries in sorted(matches.items()):
        groups = []
        for pos, code in sorted(entries):
            if not groups or pos - groups[-1][-1][0] >= 6:
                groups.append([])
            groups[-1].append((pos, code))
        for group in groups:
            if len(set(code for _, code in group)) == 1:
                pos, code = group[len(group)//2]
                result.append([edge, pos, code])
    return result


def census_use(polys, original=None, homes=None):
    # One vote per point and class. Dozens of flats can share a coordinate.
    points = defaultdict(set)
    businesses = defaultdict(set)
    residential = defaultdict(set)
    with zipfile.ZipFile(RAW/"3120904_CURVELO.zip") as archive:
        rows = csv.DictReader(io.TextIOWrapper(archive.open("3120904_CURVELO.csv"), encoding="utf8"), delimiter=";")
        for row in rows:
            lon, lat = float(row["LONGITUDE"]), float(row["LATITUDE"])
            if row["NV_GEO_COORD"] != "1" or not (-44.446 <= lon <= -44.411 and -18.770 <= lat <= -18.735):
                continue
            category = row["COD_ESPECIE"]
            if category == "1":
                if homes is not None and row["NOM_COMP_ELEM1"] not in {"FUNDOS", "ANEXO", "BARRACAO"}:
                    residential[lon, lat].add(upper(" ".join(row[k] for k in (
                        "NOM_TIPO_SEGLOGR", "NOM_TITULO_SEGLOGR", "NOM_SEGLOGR"))))
                kind = "a" if row["COD_TIPO_ESPECI"] == "103" else "h"
            elif category in {"4", "5", "8"}:
                kind = "p"  # education, health or worship
            elif category == "6":
                description = row["DSC_ESTABELECIMENTO"]
                if code := trade(description):
                    street = upper(" ".join(row[key] for key in ("NOM_TIPO_SEGLOGR", "NOM_TITULO_SEGLOGR", "NOM_SEGLOGR")))
                    businesses[lon, lat].add((street, code))
                if description.startswith(("VAGO", "VAZIO", "ESTACIONAMENTO", "GARAGEM", "SEM ")):
                    continue
                if description.startswith(("OFICINA", "DEPOSITO", "GALPAO", "FABRICA", "SERRALHERIA", "MARCENARIA")):
                    kind = "w"
                elif description.startswith(("PADARIA", "PANIFICADORA")):
                    kind = "bakery"
                elif description.startswith(("DROGARIA", "FARMACIA")):
                    kind = "pharmacy"
                elif description.startswith(("MERCEARIA", "MINIMERCADO", "MERCADINHO")):
                    kind = "market"
                else:
                    kind = "b"
            else:
                continue
            points[lon, lat].add(kind)
    tree = geo.STRtree(polys)
    queries = geo.points(local(np.array(list(points))))
    indices, distances = tree.query_nearest(queries, max_distance=6, return_distance=True)
    # An infill candidate must own a unique level-1 point within two
    # metres and beat the nearest established roof by at least one metre.
    count = Counter(indices[0])
    if original is not None:
        old = geo.STRtree(polys[:original])
    votes = defaultdict(Counter)
    classes = list(points.values())
    for (row, i), dist in zip(indices.T, distances):
        if original is not None:
            if i < original or count[row] != 1 or dist > 2:
                continue
            pt = queries[row]
            if pt.distance(polys[old.nearest(pt)]) < dist+1:
                continue
        for kind in classes[row]:
            votes[i][kind] += 1/(1+dist)
    def classify(count):
        if not count:
            return ""
        # Prefer the use of the street level for mixed buildings.
        return max(["bakery", "market", "pharmacy", *"bpwah"], key=lambda k: count[k])
    shops = defaultdict(list)
    locations = list(points)
    for (row, i), dist in zip(indices.T, distances):
        matches = businesses.get(locations[row])
        if homes is not None and not matches and count[row] == 1 and dist <= 3:
            streets = residential.get(locations[row])
            if streets and len(streets) == 1 and classes[row] <= {"h", "a"}:
                homes[i].append((queries[row], next(iter(streets))))
        if count[row] == 1 and matches and len(matches) == 1:
            shops[i].append((queries[row], *next(iter(matches))))
    return [classify(votes[i]) for i in range(len(polys))], shops


def frontage(poly, streets, buildings):
    # Clockwise ring in X/Z: the left normal points out of the wall.
    # A visible road must be in front of this segment, with no intervening
    # roof. Rank by distance, alignment and useful length, including corners.
    faces = []
    coords = list(poly.exterior.coords)
    for j, ((x, z), (u, v)) in enumerate(zip(coords, coords[1:])):
        length = math.hypot(x-u, z-v)
        if length < 2.5:
            continue
        nx, nz = (z-v)/length, (u-x)/length
        a, b = (x+u)/2, (z+v)/2
        ray = geo.LineString([(a+.05*nx, b+.05*nz), (a+28*nx, b+28*nz)])
        hits = []
        for i in streets.query(ray, predicate="intersects"):
            road = streets.geometries[i]
            depth = ray.boundary.geoms[0].distance(ray.intersection(road))
            if depth > road.distance(geo.Point(a, b))*1.35:
                continue
            look = geo.LineString([ray.coords[0], (a+nx*depth, b+nz*depth)])
            if not buildings.query(look, predicate="intersects").size:
                hits.append((depth, i))
        if hits:
            depth, road = min(hits)
            faces.append((depth-min(length, 12)*.24, j, road))
    return {edge: road for _, edge, road in sorted(faces)}


def main():
    for name, digest in INPUTS.items():
        with (RAW/name).open("rb") as file:
            if hashlib.file_digest(file, "sha256").hexdigest() != digest:
                raise ValueError(f"Unexpected source revision: {name}")
    source = json.loads((STAGE/"roofs.json").read_text())
    atlas = json.loads((STAGE/"streets.json").read_text())
    mask = public_space(atlas)
    roads = geo.STRtree([geo.LineString(np.asarray(line)/100) for w, line, *_ in atlas["roads"] if w >= 4])
    ids, polys = [], []
    adjacent = set()
    for i, poly, touching in candidates(source["roofs"]):
        shape = geo.orient_polygons(poly, exterior_cw=True) if i in MODEL_ROOFS else clean(poly, mask)
        if shape is not None:
            if touching:
                adjacent.add(len(ids))
            ids.append(i)
            polys.append(shape)
    height = heights(polys)
    uses, _ = census_use(polys)
    with (RAW/"curvelo.csv").open() as file:
        scores = {-(i+1): float(row["confidence"]) for i, row in enumerate(csv.DictReader(file))}
    chosen = [j for j, i in enumerate(ids)
              if j not in adjacent and (i >= 0 or scores[i] >= .844 or (uses[j] and height[j]))]
    # Existing detections have priority. Require independent height and
    # census support for all newly clipped candidates regardless of score.
    chosen.extend(j for j in sorted(adjacent) if uses[j] and height[j])
    # Deduplicate large overlaps within each source as well, favouring
    # existing roofs and then the higher-confidence supplemental detection.
    all_shapes = geo.STRtree(polys)
    keep = set()
    for j in chosen:
        poly = polys[j]
        if j in adjacent and any(k in keep for k in all_shapes.query(poly, predicate="intersects")):
            continue
        if any(k in keep and poly.intersection(polys[k]).area > .15 * min(poly.area, polys[k].area)
               for k in all_shapes.query(poly)):
            continue
        keep.add(j)
    chosen = sorted(keep)
    selected = [polys[j] for j in chosen]
    start = len(selected)
    proposed = list(infill(selected, {ids[j] for j in chosen}, mask))
    # A newly competing point can withdraw the sole support for an
    # earlier low-confidence detection. Resolve the conflict in favour
    # of the established roof and repeat the join on the final set.
    trial, _ = census_use(selected + [p for _, p, _ in proposed])
    lost = [polys[j] for i, j in enumerate(chosen)
            if (j in adjacent or (ids[j] < 0 and scores[ids[j]] < .844)) and not trial[i]]
    for owner, poly, h in proposed:
        if any(poly.distance(p) <= 8 for p in lost):
            continue
        adjacent.add(len(ids))
        chosen.append(len(ids))
        ids.append(owner)
        polys.append(poly)
        height.append(h)
        selected.append(poly)
    print(f"{len(selected)-start} additional census-supported roofs")
    buildings = geo.STRtree(selected)
    # A candidate removed during de-duplication cannot own a final point.
    homes = defaultdict(list)
    uses, shops = census_use(selected, homes=homes)
    for idx, j in enumerate(chosen):
        if j in adjacent:
            if not uses[idx] or not height[j] or len(buildings.query(polys[j], predicate="intersects")) != 1:
                raise ValueError(f"Unverified adjacent outline {ids[j]}")
    print(f"{len(keep & adjacent)} original adjacent outlines")
    names = [upper(n) for w, _, n, *_ in atlas["roads"] if w >= 4]
    custom = MODEL_ROOFS | {13715, 18081, 1308, 5274, 11830, 850, 8174, 4309, 1397, 9211, 6460,
                            5269, 3675, 4984, 17282, 17523, 17792, 15410, 13816, 8272, 2329, 2408,
                            9754, 17404, 12273, 2406, 4545, 8612, 13603, 13606, 18199, 14485}
    fronts = {}
    entries = {}
    cells = defaultdict(list)
    for idx, j in enumerate(chosen):
        poly, i = polys[j], ids[j]
        x, z = np.rint(np.array(poly.centroid.coords[0])*100).astype(int).tolist()
        offsets = (np.rint(geo.get_coordinates(poly.exterior)[:-1]*100).astype(int)-[x, z]).ravel().tolist()
        faces = frontage(poly, roads, buildings)
        # Hand-modelled signs have separate OSM and CNEFE checks.
        if idx in shops and i not in MODEL_ROOFS | {13715, 13606, 18199, 14485}:
            signs = storefronts(poly, faces, names, shops[idx])
            if signs:
                fronts[i] = signs
        if idx in homes and uses[idx] in {"h", "a"} and i not in fronts and i not in custom:
            doors = home_fronts(poly, faces, names, homes[idx])
            if doors:
                entries[i] = doors
        cells[f"{x//12800}:{z//12800}"].append([x, z, i, height[j], uses[idx], list(faces), *offsets])
    print(f"{len(chosen)} roofs, {sum(ids[j]<0 for j in chosen)} additions, "
          f"{sum(height[j]>0 for j in chosen)} heights, {sum(bool(r[5]) for a in cells.values() for r in a)} street fronts")
    print(Counter(uses))
    # Recheck the final rounded geometry, including edges whose endpoints
    # are clear but which span a curve or intersection.
    lanes = [geo.LineString(np.asarray(line)/100).buffer(w/2+.5)
             for w, line, *_ in atlas["roads"]]
    if buildings.query(lanes, predicate="intersects").size:
        raise ValueError("Roof inside a street clearance")
    if not MODEL_ROOFS.issubset(ids[j] for j in chosen):
        raise ValueError("Missing hand-modelled roof")
    print(f"{sum(map(len, fronts.values()))} storefronts across {len(fronts)} roofs")
    print(Counter(kind for entries in fronts.values() for _, _, kind in entries))
    trees = canopy(RAW/"CHM-2110220221.tif", atlas, buildings, OUTPUT/"cover.png")
    exposed = exposed_walls(cells, atlas, buildings, custom)
    print(f"{sum(map(len, exposed.values()))} exposed side walls on {len(exposed)} roofs")
    print(f"{len(entries)} homes with street matches")
    result = {"homes": entries, "canopy": trees, "cells": cells, "exposed": exposed, "fronts": fronts,
              "hips": plan_roofs(cells), "terrain": source["terrain"]}
    (OUTPUT/"blocks.json").write_text(json.dumps(result, separators=(",", ":"), sort_keys=True))
    shutil.copyfile(STAGE/"streets.json", OUTPUT/"streets.json")


if __name__ == "__main__":
    main()
