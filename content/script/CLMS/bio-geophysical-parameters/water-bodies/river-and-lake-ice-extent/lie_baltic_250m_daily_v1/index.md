---
title: LIE 2017-2024 (raster 250 m), Baltic, daily – version 1
evalscripts:
    - lie.js
default:
    - default
domains:
    - water
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 250m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - River and Lake Ice Extent
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1
---

## General description of the script

Classifies, in pixels, inland/freshwater bodies

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-ice-extent-baltic-v1-250m)

## Layers

### LIE

Script: `lie.js`

Classification of lake ice extent
