---
title: SCE 2017-present (raster 500 m), Europe, daily – version 1
evalscripts:
    - sce.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 500m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SCE_500M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Snow Cover Extent
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SCE_500M_DAILY_V1
---

## General description of the script

Fraction of snow cover on the ground

[Official documentation](https://land.copernicus.eu/en/products/snow/snow-cover-extent-europe-v1-0-500m)

## Layers

### SCE

Script: `sce.js`

Snow Cover Extent
