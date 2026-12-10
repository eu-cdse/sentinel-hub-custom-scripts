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
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Lake Surface Water Temperature
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1
---

## General description of the script

Provides the temperature of the water at the lake surface. The LSWT observations (every 10 days) are available at global scale at spatial resolution of ~1 km and with the temporal extent from 2002 to 2012.

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/lake-surface-water-temperature-offline-1km)

## Layers

### LSWT

Script: `lswt.js`

Lake surface skin temperature, weighted average over the aggregation period.
