---
title: LST 2021-2026 (raster 5 km), global, hourly – version 2
evalscripts:
    - lst.js
default:
    - default
domains:
    - climate
    - atmosphere
data-sources:
    - CLMS
resolutions:
    - 5km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LST_5KM_HOURLY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Land Surface Temperature
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_HOURLY_V2
---

## General description of the script

Hourly land surface temperature from geostationary sensors observations

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/hourly-land-surface-temperature-global-v2-0-5km)

## Layers

### LST

Script: `lst.js`

Land Surface Temperature
