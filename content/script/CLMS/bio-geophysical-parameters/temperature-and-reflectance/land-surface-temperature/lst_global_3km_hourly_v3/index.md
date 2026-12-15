---
title: LST 3km hourly V3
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
    - 3km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3
---

## General description of the script

Provides Land Surface Temperature estimates at global scale, at a spatial resolution of ~3 km. More information here.

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/hourly-land-surface-temperature-global-v3-0-3km)

## Layers

### LST

Script: `lst.js`

Land Surface Temperature, expressed in Kelvin.
