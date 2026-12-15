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
            - COPERNICUS_CLMS_LST_5KM_10DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_10DAILY_V2
---

## General description of the script

Statistical overview of the land surface temperature over each 10-day compositing period

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2026-05-21 – 2026-05-31 is referenced by 2026-05-21).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/10-daily-land-surface-temperature-thermal-condition-index-global-v2-0-5km)

## Layers

### TCI

Script: `tci.js`

Thermal Condition Index for the 10-day composite period
