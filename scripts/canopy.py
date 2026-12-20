"""Derive urban crown candidates and a ground-cover weight from CHMv2."""
from collections import defaultdict

import numpy as np
import rasterio as rio
import shapely as geo
from rasterio.warp import reproject, Resampling
from scipy.ndimage import gaussian_filter, maximum_filter, uniform_filter

WEST, NORTH = -1640, -2160
WIDTH, HEIGHT = 3600, 3800


def canopy(tile, atlas, roofs, cover_path):
    # Sample the same local east/south projection as the streets and roofs.
    # Pixel centres fall at half-metres. The output PNG contains weights only.
    field = np.empty((HEIGHT, WIDTH), dtype=np.float32)
    with rio.open(tile) as source:
        reproject(rio.band(source, 1), field, dst_crs="EPSG:4326",
                  dst_transform=rio.Affine(1/105450, 0, -44.43+WEST/105450,
                                           0, -1/110700, -18.755-NORTH/110700),
                  resampling=Resampling.bilinear)
    occupancy = uniform_filter((field >= 2).astype(np.float32), size=9)
    cover = occupancy.reshape(HEIGHT//4, 4, WIDTH//4, 4).mean(axis=(1, 3))
    with rio.open(cover_path, "w", driver="PNG", count=1, dtype="uint8",
                  width=WIDTH//4, height=HEIGHT//4) as dest:
        dest.write(np.rint(cover.clip(0, 1)*255).astype(np.uint8), 1)

    # Narrow isolated spikes and low scrub make poor tree trunks. Look for
    # broad peaks, then suppress near ties on flat or diagonally joined crowns.
    field = gaussian_filter(field, sigma=1.35)
    rows, cols = np.where((field == maximum_filter(field, size=9)) &
                          (field >= 4) & (field <= 30) & (occupancy >= .28))
    points = geo.points(cols+WEST+.5, rows+NORTH+.5)
    exclude = [geo.Polygon(np.asarray(ring)/100) for _, _, ring in atlas["sites"]]
    exclude.extend(geo.Polygon(np.asarray(ring)/100) for _, kind, ring, *_ in atlas["plots"]
                   if kind not in {"grass", "wood"})
    exclude.extend(geo.Polygon(np.asarray(ring)/100) for wet, ring in atlas["parks"] if wet)
    exclude.extend(geo.LineString(np.asarray(line)/100).buffer(w/2)
                   for w, line, *_ in atlas["roads"])
    exclude.extend(geo.LineString(np.asarray(line)/100).buffer(2)
                   for line in [atlas["route"], *atlas["treeRows"], *atlas["tracks"], *atlas["waterways"]])
    accepted = np.ones(len(points), dtype=bool)
    for index, gap in [(roofs, 1.65), (geo.STRtree(exclude), 1.25)]:
        hit, _ = index.query(points, predicate="dwithin", distance=gap)
        accepted[hit] = False

    crowns = defaultdict(list)
    busy = np.zeros(field.shape, dtype=bool)
    for k in np.argsort(-field[rows, cols], kind="stable"):
        i, j = rows[k], cols[k]
        if not accepted[k] or busy[i, j]:
            continue
        height = float(field[i, j])
        diameter = min(height*1.07, 3+8*float(occupancy[i, j]))
        x, z = int(j)+WEST, int(i)+NORTH
        crowns[f"{x//128}:{z//128}"].append([x, z, round(height*10), round(diameter*10)])
        r = max(5, round(diameter*.68))
        busy[max(0, i-r):i+r+1, max(0, j-r):j+r+1] = True
    count = sum(map(len, crowns.values()))
    print(f"{count} inferred tree crowns across {len(crowns)} cells")
    return crowns
