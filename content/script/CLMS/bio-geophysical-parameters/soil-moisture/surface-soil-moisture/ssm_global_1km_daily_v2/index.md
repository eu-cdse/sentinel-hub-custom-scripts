---
title: SSM 1km daily V2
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
      datasetId: COPERNICUS_CLMS_SSM_GLOBAL_1KM_DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Surface Soil Moisture
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SSM_GLOBAL_1KM_DAILY_V2
---

## General description of the script

Surface Soil Moisture estimates are provided daily at global scale, at a spatial resolution of ~1 km, derived from Sentinel-1 C-SAR.

[Official documentation](https://land.copernicus.eu/en/products/soil-moisture/daily-surface-soil-moisture-v2.0)

## Layers

### SSM

Script: `ssm.js`

Surface Soil Moisture of the top 5 cm of soil, expressed as a degree of saturation (%).
