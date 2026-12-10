---
title: DMP 2014-present (raster 300 m), global, 10-daily – version 2
evalscripts:
    - dmp.js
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
      datasetId: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the overall growth rate, or net dry biomass increase, of the vegetation. It is equivalent to Net Primary Production (NPP) but expressed in kg of dry matter per hectare and per day. Every 10-days, estimates are available at global scale, at a spatial resolution of ~300 m, from January 2014 to the present.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/dry-matter-productivity-v2-0-300m)

## Layers

### DMP

Script: `dmp.js`

Dry Matter Productivity is defined as the overall growth rate, or dry biomass increase, of the vegetation. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).
