---
title: SSM 2014-present (raster 1 km), Europe, daily – version 1
evalscripts:
    - ssm.js
default:
    - default
domains:
    - water
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SSM_1KM_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SSM_1KM_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SSM_1KM_DAILY_V1
---

## General description of the script

Provides information on the relative water content of the top few centimeters soil, describing how wet or dry the soil is in its topmost layer, expressed in percent saturation.

[Official documentation](https://land.copernicus.eu/en/products/soil-moisture/daily-surface-soil-moisture-v1.0)

## Layers

### SSM

Script: `ssm.js`

Provides information on the relative water content of the top few centimeters soil, describing how wet or dry the soil is in its topmost layer, expressed in percent saturation.
