---
title: LIE 2021-2025 (raster 500 m), Northern Hemisphere, daily – version 1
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
    - 500m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LIE_500M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LIE_500M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LIE_500M_DAILY_V1
---

## General description of the script

Classifies, in pixels, inland/freshwater bodies

Each daily product combines the acquisitions of one day and is referenced by 00:00 UTC of that day (e.g. acquisitions from 2026-03-31 00:19 UTC to 2026-03-31 22:30 UTC are referenced by 2026-03-31 00:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-ice-extent-northern-hemisphere-500m)

## Layers

### LIE

Script: `lie.js`

Classification of lake ice extent
