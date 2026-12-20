# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.5.5", "rasterio==1.5.2", "scipy==1.17.1"]
# ///
"""Build soft ground weights for Curvelo from ESA WorldCover 2021 v200.

See SOURCES.md for attribution and the S21W045 input. No street imagery.
"""
from pathlib import Path

import numpy as np
import rasterio as rio
from rasterio.warp import reproject, Resampling
from scipy.ndimage import gaussian_filter

# 5 m working pixels let us feather 10 m boundaries. Nearest neighbour
# reprojection preserves the discrete classes before filtering.
classes = np.zeros((760, 720), dtype=np.uint8)
with rio.open(Path(".handoff/WorldCover-2021.tif")) as dataset:
    reproject(rio.band(dataset, 1), classes, dst_crs="EPSG:4326",
              dst_transform=rio.Affine(5/105450, 0, -44.43-1640/105450,
                                       0, -5/110700, -18.755+2160/110700),
              resampling=Resampling.nearest)
print(dict(zip(*[a.tolist() for a in np.unique(classes, return_counts=True)])))
assert np.isin(classes, [10, 20, 30, 40, 50, 60, 80, 90, 95, 100]).all()
# Built land and surface water defer to the detailed city and lake meshes.
with rio.open("public/city/land.png", "w", driver="PNG", count=3, dtype="uint8",
              width=720, height=760) as dest:
    for band, codes in enumerate(((10, 90, 95), (20, 30, 40, 100), (60,)), 1):
        weight = gaussian_filter(np.isin(classes, codes).astype("float32"), sigma=1.15)
        dest.write(np.rint(weight.clip(0, 1)*255).astype("uint8"), band)
for j in range(5):
    print(" ".join(f"{chr(65+i)}{j+1} {np.mean(tile != 50):.0%}"
                   for i, tile in enumerate(np.hsplit(np.vsplit(classes, 5)[j], 5))))
