"""Infer exposed low-rise walls, without adding addresses or entrances."""
import numpy as np
import shapely as geo


def exposed_walls(cells, atlas, buildings, skip):
    # Start from the exported rings so indices are identical in the renderer.
    edges = []
    for rows in cells.values():
        for x, z, owner, height, use, fronts, *offsets in rows:
            if owner in skip or height >= 19 or use == "w":
                continue
            points = (np.reshape(offsets, (-1, 2)) + [x, z]) / 100
            for i, (a, b) in enumerate(zip(points, np.roll(points, -1, axis=0))):
                if i not in fronts and np.linalg.norm(b-a) >= 4.5:
                    edges.append((owner, i, a, b))
    # One ray at the midpoint can see through a narrow gap. Require a clear
    # view from the central 70% of the wall to the nearest named road.
    roads = geo.STRtree([geo.LineString(np.asarray(line)/100)
                         for w, line, name, *_ in atlas["roads"] if w >= 4 and name])
    if not edges or not len(roads):
        return {}
    a = np.array([e[2] for e in edges])
    b = np.array([e[3] for e in edges])
    mid = (a+b)/2
    normals = (b-a)[:, ::-1]*[-1, 1]
    normals /= np.linalg.norm(normals, axis=1)[:, None]
    centres = geo.points(mid)
    links = roads.geometries[roads.nearest(centres)]
    hits = geo.line_interpolate_point(links, geo.line_locate_point(links, centres))
    targets = geo.get_coordinates(hits)
    delta = targets-mid
    distance = np.linalg.norm(delta, axis=1)
    visible = (distance <= 36) & ((normals*delta).sum(axis=1) >= .68*distance)
    result = {}
    for j in np.flatnonzero(visible):
        owner, i, _, _ = edges[j]
        along = (b[j]-a[j])*.35
        start = mid[j]+normals[j]*.1
        sight = geo.Polygon([start-along, start+along, targets[j]])
        if sight.area > 2 and not buildings.query(sight, predicate="intersects").size:
            result.setdefault(owner, []).append(i)
    return result
