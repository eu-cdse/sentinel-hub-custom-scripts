---
title: GPP 2014-present (raster 300 m), global, 10-daily – version 2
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
      datasetId: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day. Every 10-days, estimates are available at global scale, at a spatial resolution of ~ 300 m, from January 2014 to the present.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-10).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-primary-production-v2-0-300m)

## Layers

### GPP

Script: `gpp.js`

GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.
