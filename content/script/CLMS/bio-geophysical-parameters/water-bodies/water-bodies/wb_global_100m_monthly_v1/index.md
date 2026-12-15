---
title: Water Bodies 2020-present (raster 100 m), global, monthly – version 1
evalscripts:
    - wb.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_WB_100M_MONTHLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WB_100M_MONTHLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WB_100M_MONTHLY_V1
---

## General description of the script

Detects the areas covered by inland water

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-bodies-global-v1-0-100m)

## Layers

### WB

Script: `wb.js`

Water Bodies
