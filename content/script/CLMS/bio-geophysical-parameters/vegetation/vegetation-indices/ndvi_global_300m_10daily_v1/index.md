---
title: NDVI 2014-2020 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - ndvi.js
default:
    - default
domains:
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Indices
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_NDVI_300M_10DAILY_V1
---

## General description of the script

NDVI is an indicator of the greenness of the biomass.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/normalized-difference-vegetation-index-300m-v1.0)

## Layers

### NDVI

Script: `ndvi.js`

NDVI is an indicator of the greenness of the biomass.
