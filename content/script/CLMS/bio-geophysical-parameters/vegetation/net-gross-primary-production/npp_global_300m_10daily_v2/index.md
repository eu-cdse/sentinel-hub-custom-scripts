---
title: NPP 2014-present (raster 300 m), global, 10-daily – version 2
evalscripts:
    - npp.js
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
      datasetId: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Net/Gross Primary Production
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day. It is equal to the difference between the Gross Primary Production (GPP), i.e. the total amount of carbon produced through photosynthesis, and the amount of energy used for plant respiration. Every 10-days, estimates are available at global scale, at a spatial resolution of ~ 300 m, from January 2014 to the present.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/net-primary-production-v2-0-300m)

## Layers

### NPP

Script: `npp.js`

NPP is defined as the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day.
