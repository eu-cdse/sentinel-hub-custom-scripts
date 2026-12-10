---
title: GDMP 2014-2026 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - gdmp.js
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
      datasetId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0
---

## General description of the script

Equivalent to Gross Primary Production (GPP)

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-dry-matter-productivity-v1-0-300m)

## Layers

### GDMP

Script: `gdmp.js`

Gross Dry Matter Productivity
