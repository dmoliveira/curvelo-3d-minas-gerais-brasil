"""Offline straight skeletons for non-rectangular eaves in blocks.json."""
from collections import Counter

import shapely as geo
from py_straight_skeleton import compute_skeleton


def roof_plan(row):
    # Local centimetres. Reverse south to north for the library's CCW input.
    boundary = list(zip(row[6::2], row[7::2]))
    original = geo.Polygon(boundary)
    skeleton = compute_skeleton(exterior=[(x, -z) for x, z in boundary], holes=[])
    corners = [(round(n.position.x), -round(n.position.y)) for n in skeleton.nodes]
    if corners[:len(boundary)] != boundary or len(set(corners)) != len(corners):
        return None
    # Validate *rounded* faces. Some very short edges or near-collinear
    # survey points collapse at centimetre precision. Leave those roofs flat.
    planes = []
    rings = []
    for indices in skeleton.get_faces():
        face = indices[:-1]
        if len(face) < 3 or indices[0] != indices[-1] or len(set(face)) != len(face):
            return None
        poly = geo.Polygon([corners[i] for i in face])
        if not poly.is_valid or poly.area < 1:
            return None
        planes.append(poly)
        rings.append(face)
    if len(planes) != len(boundary) or sum(p.area for p in planes) != original.area:
        return None
    if not geo.union_all(planes).equals(original):
        return None
    extra = []
    for i in range(len(boundary), len(corners)):
        t = round(skeleton.nodes[i].time)
        if t <= 0:
            return None
        extra.extend([*corners[i], t])
    return [extra, rings] if extra else None


def plan_roofs(cells):
    plans = {}
    failures = Counter()
    for rows in cells.values():
        for row in rows:
            # Convex four-corner roofs already have a fast analytic hip.
            if len(row) == 14:
                continue
            try:
                plan = roof_plan(row)
            except (RuntimeError, ValueError, ArithmeticError, IndexError) as error:
                failures[type(error).__name__] += 1
                continue
            if plan:
                plans[row[2]] = plan
            else:
                failures['degenerate'] += 1
    print(f"{len(plans)} irregular roof plans, fallback counts {dict(failures)}")
    return plans
