# Curvelo by area

Open the map and select the grid counter. North is up. Columns run west to east, rows north to south. The 25 rectangles measure 720 × 760 m each and cover the 3.6 × 3.8 km playable area. **C2** includes the São Geraldo approach. **C3** includes the Matriz and both ends of Praça Tiradentes. The game credits a visit when the player enters the area, including by map travel.

## Street and building checks · 20 December 2026

Each row compares street centre lines with a [map extract](https://www.openstreetmap.org/copyright) © OpenStreetMap contributors, ODbL. Samples run both ways at intervals of at most 2 m, including segment ends. Each sample is compared with the nearest segment of the same way ID in the other dataset. The small differences reflect rounding to centimetres. Shared ways count in each area they cross. These numbers measure agreement with OSM, which is also the source of the street plan. They say nothing about real-world surveying errors, road widths, lane markings or missing OSM features.

Roof counts assign each source record by its centre. A further 404 lie beyond the walking limits. Height counts indicate satellite estimates. Front counts indicate at least one street-facing edge inferred by the generator. Trees count canopy candidates before local exclusions. Landings are distinct street probes selected near nine positions per area. Shifts count probes moved by more than 10 cm during arrival. See [data sources and limitations](../SOURCES.md).

| Area | Ways | Samples | Max Δ (m) | Roofs | Heights | Fronts | Trees | Landings | Shifts |
|:----|----:|----:|----:|----:|----:|----:|----:|----:|----:|
| A1 | 25 | 5093 | 0.007 | 100 | 71 | 64 | 337 | 9 | 0 |
| B1 | 40 | 7258 | 0.007 | 726 | 589 | 524 | 506 | 9 | 0 |
| C1 | 54 | 11087 | 0.007 | 1208 | 1050 | 972 | 376 | 9 | 0 |
| D1 | 28 | 5528 | 0.007 | 238 | 208 | 180 | 422 | 9 | 0 |
| E1 | 9 | 1726 | 0.005 | 68 | 56 | 47 | 454 | 9 | 0 |
| A2 | 73 | 10891 | 0.007 | 403 | 340 | 312 | 276 | 9 | 0 |
| B2 | 34 | 7899 | 0.007 | 583 | 501 | 402 | 497 | 9 | 0 |
| C2 | 82 | 10312 | 0.007 | 856 | 742 | 622 | 364 | 9 | 0 |
| D2 | 91 | 11198 | 0.007 | 696 | 611 | 499 | 313 | 9 | 0 |
| E2 | 40 | 7144 | 0.007 | 511 | 442 | 380 | 327 | 9 | 0 |
| A3 | 47 | 8724 | 0.007 | 424 | 391 | 314 | 454 | 9 | 0 |
| B3 | 56 | 10815 | 0.006 | 1114 | 1008 | 798 | 334 | 9 | 0 |
| C3 | 134 | 14666 | 0.007 | 1048 | 960 | 816 | 296 | 9 | 0 |
| D3 | 63 | 11360 | 0.007 | 1315 | 1179 | 950 | 348 | 9 | 0 |
| E3 | 46 | 6341 | 0.007 | 545 | 465 | 399 | 468 | 9 | 0 |
| A4 | 55 | 9516 | 0.007 | 431 | 384 | 346 | 478 | 9 | 0 |
| B4 | 70 | 13044 | 0.007 | 1189 | 1072 | 831 | 180 | 9 | 0 |
| C4 | 103 | 15508 | 0.007 | 984 | 906 | 753 | 265 | 9 | 0 |
| D4 | 67 | 11495 | 0.006 | 1274 | 1135 | 902 | 378 | 9 | 0 |
| E4 | 10 | 1276 | 0.007 | 200 | 164 | 143 | 359 | 6 | 0 |
| A5 | 45 | 11363 | 0.006 | 1511 | 1366 | 1072 | 220 | 9 | 0 |
| B5 | 81 | 13526 | 0.007 | 1474 | 1325 | 991 | 277 | 9 | 0 |
| C5 | 96 | 13502 | 0.007 | 884 | 763 | 635 | 223 | 9 | 0 |
| D5 | 50 | 9755 | 0.007 | 832 | 725 | 637 | 254 | 9 | 0 |
| E5 | 9 | 1664 | 0.006 | 46 | 29 | 31 | 258 | 9 | 0 |

## Review and reproduction

All 25 cells received a rendered street check. The C2 São Geraldo approach and C3 Matriz, Coreto and northern gardens have additional street and aerial references. An area can pass every check above while individual houses, doors, walls, signs or trees still need correction. The map check marks record play history only.

Run the development server, substitute its port and use a recent Node with TypeScript support. The first script writes the per-cell screenshots and the positions it actually reached to the ignored `artifacts/grid/` directory. The comparison expects a complete OSM API 0.6 JSON map response with way nodes. A later extract may show edits since this review.

```sh
node scripts/grid.mjs http://127.0.0.1:5173/
curl --compressed -fL 'https://api.openstreetmap.org/api/0.6/map.json?bbox=-44.445553,-18.769815,-44.411411,-18.735485' -o artifacts/grid/osm.json
node scripts/compare-grid.mjs artifacts/grid/osm.json
node scripts/explore.mjs http://127.0.0.1:5173/
```
