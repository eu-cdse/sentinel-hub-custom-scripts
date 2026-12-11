---
title: GDMP 2014-present (raster 300 m), global, 10-daily – version 2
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
      datasetId: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the total amount of dry matter produced by land plants per unit time through photosynthesis. It is equivalent to Gross Primary Production (GPP) but expressed in kg of dry matter per hectare and per day. Every 10-days estimates are available at global scale, at a spatial resolution of ~ 300 m, from January 2014 to the present.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/gross-dry-matter-productivity-v2-0-300m)

## Layers

### GDMP

Script: `gdmp.js`

GDMP represents the total amount of dry matter produced by land plants per unit time through photosynthesis. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).
