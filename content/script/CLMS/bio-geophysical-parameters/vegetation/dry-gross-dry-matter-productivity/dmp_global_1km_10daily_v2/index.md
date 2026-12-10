---
title: DMP 1999-2020 (raster 1 km), global, 10-daily – version 2
evalscripts:
    - dmp.js
    - qflag.js
default:
    - default
domains:
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_DMP_1KM_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_DMP_1KM_10DAILY
---

## General description of the script

DMP represents the overall growth rate or dry biomass increase of the vegetation and is directly related to ecosystem Net Primary Production (NPP), however with units customized for agro-statistical purposes (kg/ha/day). Every 10-days estimates are available at global scale in the spatial resolution of about 1km and with the temporal extent from 1999 to June 2020.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/dry-matter-productivity-v2-0-1km)

## Layers

### DMP

Script: `dmp.js`

Dry Matter Productivity

### QFLAG

Script: `qflag.js`

Bitwise quality flag
