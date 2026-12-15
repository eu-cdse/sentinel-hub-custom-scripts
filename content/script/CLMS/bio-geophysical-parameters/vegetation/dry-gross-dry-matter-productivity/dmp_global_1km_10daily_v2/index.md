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
            - COPERNICUS_CLMS_DMP_1KM_10DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_DMP_1KM_10DAILY
---

## General description of the script

DMP represents the overall growth rate or dry biomass increase of the vegetation and is directly related to ecosystem Net Primary Production (NPP), however with units customized for agro-statistical purposes (kg/ha/day). Every 10-days estimates are available at global scale in the spatial resolution of about 1km and with the temporal extent from 1999 to June 2020.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2020-06-21 – 2020-06-30 is referenced by 2020-06-30).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/dry-matter-productivity-v2-0-1km)

## Layers

### DMP

Script: `dmp.js`

Dry Matter Productivity

### QFLAG

Script: `qflag.js`

Bitwise quality flag
