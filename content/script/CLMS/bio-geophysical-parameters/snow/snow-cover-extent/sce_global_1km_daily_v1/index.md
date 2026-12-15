---
title: SCE 2025-present (raster 1km), global, daily – version 1
evalscripts:
    - sce.js
    - unc.js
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
      datasetId: COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1
---

## General description of the script

Provides for global land areas (excluding Antarctica) daily maps of the fraction of snow cover on ground (also in forested areas) per pixel in percentage (0% – 100%). The data is available in near real time with a pixel spacing of about 1 km and with the temporal extent from December 2025 to present.

Each daily product combines the acquisitions of one day and is referenced by 00:00 UTC of that day (e.g. acquisitions from 2026-11-15 00:49 UTC to 2026-11-15 23:40 UTC are referenced by 2026-11-15 00:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/snow/snow-cover-global-v1-0-1km)

## Layers

### SCE

Script: `sce.js`

Daily global snow cover extent at 1km resolution from VIIRS and SLSTR sensors.

### UNC

Script: `unc.js`

Unbiased Root Mean Square Error for Snow Cover Extent at 1km resolution.
