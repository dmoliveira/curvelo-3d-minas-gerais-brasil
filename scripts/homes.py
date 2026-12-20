"""Select likely residential frontages on the exported, clipped roof edges."""
from collections import defaultdict
import math

import shapely as geo


def home_fronts(poly, faces, names, observations):
    # A CNEFE location identifies an address, not an exact threshold. Keep
    # only the street side and a coarse metre bin. Never export the survey.
    corners = list(poly.exterior.coords)
    sides = {i: geo.LineString(corners[i:i+2]) for i, road in faces.items() if names[road]}
    groups = defaultdict(list)
    for point, street in observations:
        candidates = []
        for edge, wall in sides.items():
            if names[faces[edge]] != street or wall.length < 3:
                continue
            d, offset = wall.distance(point), wall.project(point)
            if d <= 4 and .5 <= offset <= wall.length-.5:
                candidates.append((d, edge, offset))
        if not candidates:
            continue
        candidates.sort()
        d, edge, offset = candidates[0]
        if len(candidates) > 1 and candidates[1][0] < d+1:
            continue
        groups[edge].append(offset)
    result = []
    for edge, offsets in sorted(groups.items()):
        # A set of flats or a rear unit can share the same street entry.
        # Require four metres between distinct inferred doors.
        bins = []
        for offset in sorted(offsets):
            if not bins or offset-bins[-1][-1] >= 4:
                bins.append([])
            bins[-1].append(offset)
        marks = [round(sum(b)/len(b)) for b in bins]
        last = math.floor(sides[edge].length-1)
        result.append([edge, *[max(1, min(m, last)) for m in marks]])
    return result
