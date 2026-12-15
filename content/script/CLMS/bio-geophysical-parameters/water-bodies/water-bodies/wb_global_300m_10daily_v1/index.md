---
title: Water Bodies 2014-2020 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - wb.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_WB_300M_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WB_300M_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WB_300M_10DAILY_V1
---

## General description of the script

Detects the areas covered by inland water.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2020-12-21 – 2020-12-31 is referenced by 2020-12-21).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-bodies-global-v1-0-300m)

## Layers

### WB

Script: `wb.js`

Water Bodies detection layer

### WB

Script: `wb.js`

Water Bodies detection layer
