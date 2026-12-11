---
title: Lake Surface Water Temperature 2016-present (raster 1 km), global, 10-daily, Near Real Time – version 1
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
      datasetId: COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Lake Surface Water Temperature
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1
---

## General description of the script

Provides the temperature of the water at the lake surface. The near real time observations (every 10 days) are available at global scale at spatial resolution of ~1 km and with the temporal extent from 2016 to present.

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/lake-surface-water-temperature-near-real-time-v1-0-1km)

## Layers

### LSWT

Script: `lswt.js`

Lake surface skin temperature, weighted average over the aggregation period.
