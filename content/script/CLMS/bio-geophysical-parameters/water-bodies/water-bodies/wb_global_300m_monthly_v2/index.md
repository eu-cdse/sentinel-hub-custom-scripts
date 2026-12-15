---
title: Water Bodies 2020-present (raster 300 m), global, monthly – version 2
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
      datasetId: COPERNICUS_CLMS_WB_300M_MONTHLY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WB_300M_MONTHLY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WB_300M_MONTHLY_V2
---

## General description of the script

Detects the areas covered by inland water

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-bodies-global-v2-0-300m)

## Layers

### WB

Script: `wb.js`

Water Bodies
