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
            - Water Bodies
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WB_1KM_10DAILY_V2
---

## General description of the script

Detects the areas covered by inland water.

## Layers

### WB

Script: `wb.js`

Water Bodies detection layer
