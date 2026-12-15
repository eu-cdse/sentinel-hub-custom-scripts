---
title: SCE 2018-2026 (raster 1 km), Northern Hemisphere, daily – version 1
evalscripts:
    - sce.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1
---

## General description of the script

Fraction of snow cover on the ground

Each daily product combines the acquisitions of one day and is referenced by 00:00 UTC of that day (e.g. acquisitions from 2026-04-06 00:37 UTC to 2026-04-06 23:00 UTC are referenced by 2026-04-06 00:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/snow/snow-cover-extent-northern-hemisphere-v1-0-1km)

## Layers

### SCE

Script: `sce.js`

Snow Cover Extent
