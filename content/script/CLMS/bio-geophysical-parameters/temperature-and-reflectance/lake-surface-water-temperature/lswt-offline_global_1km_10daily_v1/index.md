---
title: Lake Surface Water Temperature 2002-2012 (raster 1 km), global, 10-daily, Offline – version 1
evalscripts:
    - lswt.js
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
      datasetId: COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1
---

## General description of the script

Provides the temperature of the water at the lake surface. The LSWT observations (every 10 days) are available at global scale at spatial resolution of ~1 km and with the temporal extent from 2002 to 2012.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2012-04-01 – 2012-04-10 is referenced by 2012-04-01).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/lake-surface-water-temperature-offline-1km)

## Layers

### LSWT

Script: `lswt.js`

Lake surface skin temperature, weighted average over the aggregation period.
