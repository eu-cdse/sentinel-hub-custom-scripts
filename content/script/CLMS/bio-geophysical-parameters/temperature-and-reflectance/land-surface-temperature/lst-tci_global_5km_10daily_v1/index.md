---
title: LST (TCI) 2017-2021 (raster 5 km), global, 10-daily – version 1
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
      datasetId: COPERNICUS_CLMS_LST_5KM_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LST_5KM_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_10DAILY_V1
---

## General description of the script

Provides a statistical overview of the land surface temperature over each 10-day compositing period regardless of any specific hour and every geostationary sensor image pixel. The data are available at global scale in the spatial resolution of about 5 km and covers the period from January 2017 to January 2021.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2021-01-01 – 2021-01-10 is referenced by 2021-01-01).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/10-daily-land-surface-temperature-thermal-condition-index-global-v1-0-5km)

## Layers

### TCI

Script: `tci.js`

Thermal Condition Index for the 10-day composite period
