---
title: GPP 2023-2026 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - gpp.js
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
      datasetId: COPERNICUS_CLMS_GPP_300M_10DAILY_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Net/Gross Primary Production
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GPP_300M_10DAILY_RT0
---

## General description of the script

Provides the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time. 10-daily observations are available at global scale in the spatial resolution of 300 m and with the temporal extent from 2023 to 2026.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-primary-production-v1-0-300m)

## Layers

### GPP

Script: `gpp.js`

Gross Primary Production
