---
title: FAPAR 1999-2020 (raster 1 km), global, 10-daily – version 2
evalscripts:
    - clms_global_fapar_1km_v2_10daily.js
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
      datasetId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Properties
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FAPAR_1KM_10DAILY
---

## General description of the script

FAPAR quantifies the fraction of the solar radiation absorbed by live plants for photosynthesis. Every 10-days estimates are available at global scale in the spatial resolution of about 1 km covering the period from 1999 to June 2020 from SPOT/VEGETATION and PROBA-V data.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-absorbed-photosynthetically-active-radiation-v2-0-1km)

## Layers

### FAPAR

Script: `clms_global_fapar_1km_v2_10daily.js`

Fraction of Absorbed PAR
