---
title: FAPAR 2014-present (raster 300 m), global, 10-daily – version 2
evalscripts:
    - fapar.js
    - nobs.js
    - rmse.js
    - lafter.js
    - lbefore.js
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
      datasetId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0
---

## General description of the script

Quantifies the fraction of the solar radiation absorbed by live plants for photosynthesis. Every 10-days estimates are available at global scale, in the spatial resolution of ~ 300 m, from January 2014 to the present.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-10).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-absorbed-photosynthetically-active-radiation-v2-0-300m)

## Layers

### FAPAR

Script: `fapar.js`

FAPAR represents the fraction of photosynthetically active radiation [0.4-0.7 μm] that is absorbed by vegetation. FAPAR is defined as instantaneous at 10:00 local time.

### NOBS

Script: `nobs.js`

Number of available valid instantaneous FAPAR values in the compositing window.

### RMSE on FAPAR

Script: `rmse.js`

RMSE is computed between the final dekadal FAPAR value and the available valid instantaneous values in the compositing window.

### LENGTH_AFTER

Script: `lafter.js`

Length of the semi-period after the dekadal date of the compositing window [days].

### LENGTH_BEFORE

Script: `lbefore.js`

Length of the semi-period before the dekadal date of the compositing window [days].
