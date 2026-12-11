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
            - Net/Gross Primary Production
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day. Every 10-days, estimates are available at global scale, at a spatial resolution of ~ 300 m, from January 2014 to the present.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-primary-production-v2-0-300m)

## Layers

### GPP

Script: `gpp.js`

GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.
