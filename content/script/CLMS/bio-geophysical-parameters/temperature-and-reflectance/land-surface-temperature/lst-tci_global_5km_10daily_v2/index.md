---
title: LST (TCI) 2021-2026 (raster 5 km), global, 10-daily – version 2
evalscripts:
    - tci.js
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
      datasetId: COPERNICUS_CLMS_LST_5KM_10DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Land Surface Temperature
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_10DAILY_V2
---

## General description of the script

Statistical overview of the land surface temperature over each 10-day compositing period

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/10-daily-land-surface-temperature-thermal-condition-index-global-v2-0-5km)

## Layers

### TCI

Script: `tci.js`

Thermal Condition Index for the 10-day composite period
