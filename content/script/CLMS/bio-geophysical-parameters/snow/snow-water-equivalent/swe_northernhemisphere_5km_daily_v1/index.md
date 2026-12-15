---
title: SWE 2006-2024 (raster 5 km), Northern Hemisphere, daily – version 1
evalscripts:
    - swe.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 5km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SWE_5KM_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SWE_5KM_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SWE_5KM_DAILY_V1
---

## General description of the script

Provides for the Northern Hemisphere daily updates of the equivalent amount of liquid water stored in the snow pack.

[Official documentation](https://land.copernicus.eu/en/products/snow/snow-water-equivalent-v1-0-5km)

## Layers

### SWE

Script: `swe.js`

Snow Water Equivalent
