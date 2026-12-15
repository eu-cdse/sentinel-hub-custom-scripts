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
            - COPERNICUS_CLMS_LST_5KM_HOURLY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_HOURLY_V2
---

## General description of the script

Hourly land surface temperature from geostationary sensors observations

Each product is referenced by the full hour and covers the 30 minutes before and after it (e.g. 2026-06-01 06:30 UTC – 2026-06-01 07:30 UTC is referenced by 2026-06-01 07:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/hourly-land-surface-temperature-global-v2-0-5km)

## Layers

### LST

Script: `lst.js`

Land Surface Temperature
