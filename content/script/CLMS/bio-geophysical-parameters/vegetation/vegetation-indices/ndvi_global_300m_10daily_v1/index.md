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
            - COPERNICUS_CLMS_NDVI_300M_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_NDVI_300M_10DAILY_V1
---

## General description of the script

NDVI is an indicator of the greenness of the biomass.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2021-01-01 – 2021-01-10 is referenced by 2021-01-01).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/normalized-difference-vegetation-index-300m-v1.0)

## Layers

### NDVI

Script: `ndvi.js`

NDVI is an indicator of the greenness of the biomass.
