---
title: GDMP 1999-2020 (raster 1 km), global, 10-daily – version 2
evalscripts:
    - gdmp.js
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
      datasetId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2
---

## General description of the script

GDMP is equivalent to Gross Primary Production (GPP). Every 10-days estimates are available at global scale in the spatial resolution of about 1km and with the temporal extent from 1999 to June 2020.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-dry-matter-productivity-v2-0-1km)

## Layers

### GDMP

Script: `gdmp.js`

Gross Dry Matter Productivity
