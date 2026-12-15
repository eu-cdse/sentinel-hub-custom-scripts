---
title: Water Bodies (raster 1km), global, 10-daily – version 2
evalscripts:
    - wb.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_WB_1KM_10DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WB_1KM_10DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WB_1KM_10DAILY_V2
---

## General description of the script

Detects the areas covered by inland water.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2018-03-21 – 2018-03-31 is referenced by 2018-03-21).

## Layers

### WB

Script: `wb.js`

Water Bodies detection layer
