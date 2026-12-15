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
            - COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0
---

## General description of the script

Equivalent to Gross Primary Production (GPP)

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-02-21 – 2026-02-28 is referenced by 2026-02-28).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-dry-matter-productivity-v1-0-300m)

## Layers

### GDMP

Script: `gdmp.js`

Gross Dry Matter Productivity
