---
title: Fraction of Green Vegetation Cover 2014-present (raster 300 m), global, 10-daily – version 2
evalscripts:
    - FCOVER.js
    - RMSE.js
    - NOBS.js
    - LBEFORE.js
    - LAFTER.js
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
      datasetId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Properties
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about the fraction of ground covered by green vegetation. Every 10-days estimates are available at global scale in the spatial resolution of ~ 300 m from January 2014 to the present.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-green-vegetation-cover-v2-0-300m)

## Layers

### FCOVER

Script: `FCOVER.js`

FCOVER is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction.

### RMSE on FCOVER

Script: `RMSE.js`

RMSE is computed between the final dekadal FCOVER value and the available valid instantaneous values in the compositing window.

### NOBS

Script: `NOBS.js`

Number of available valid instantaneous FCOVER values in the compositing window.

### LENGTH_BEFORE

Script: `LBEFORE.js`

Length of the semi-period before the dekadal date of the compositing window [days].

### LENGTH_AFTER

Script: `LAFTER.js`

Length of the semi-period after the dekadal date of the compositing window [days].
