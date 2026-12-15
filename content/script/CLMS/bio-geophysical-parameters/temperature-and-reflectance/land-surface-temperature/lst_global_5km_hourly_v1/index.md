---
title: LST 2010-2021 (raster 5 km), global, hourly – version 1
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
      datasetId: COPERNICUS_CLMS_LST_5KM_HOURLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LST_5KM_HOURLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_HOURLY_V1
---

## General description of the script

Hourly land surface temperature from geostationary sensors observations

Each product is referenced by the full hour and covers the 30 minutes before and after it (e.g. 2021-01-18 12:30 UTC – 2021-01-18 13:30 UTC is referenced by 2021-01-18 13:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/hourly-land-surface-temperature-global-v1-0-5km)

## Layers

### LST

Script: `lst.js`

Land Surface Temperature
