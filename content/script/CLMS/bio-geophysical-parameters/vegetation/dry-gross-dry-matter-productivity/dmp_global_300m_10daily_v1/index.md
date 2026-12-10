---
title: DMP 2014-2026 (raster 300 m), global, 10-daily – version 1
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
      datasetId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Dry/Gross Dry Matter Productivity
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_DMP_300M_10DAILY_RT0
---

## General description of the script

Represents the overall growth rate or dry biomass increase of the vegetation and is directly related to ecosystem Net Primary Production (NPP), however with units customized for agro-statistical purposes (kg/ha/day). Every 10-days estimates are available in near real time at global scale in the spatial resolution of about 300 m from January 2014 to June 2020 based upon PROBA-V data with version 1.0 and from July 2020 to February 2026 based upon Sentinel-3/OLCI data with version 1.1.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/dry-matter-productivity-v1-0-300m)

## Layers

### DMP

Script: `dmp.js`

Dry Matter Productivity
