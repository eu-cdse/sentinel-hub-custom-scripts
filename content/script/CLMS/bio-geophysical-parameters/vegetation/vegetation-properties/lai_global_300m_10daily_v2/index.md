---
title: Leaf Area Index 2014-present (raster 300 m), global, 10-daily – version 2
evalscripts:
    - lafter.js
    - lai.js
    - lbefore.js
    - nobs.js
    - rmse.js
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
      datasetId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0
---

## General description of the script

Provides information about Leaf Area Index, defined as half the total area of green elements of the canopy per unit horizontal ground area. Every 10-days estimates are available at global scale in the spatial resolution of ~300 m from January 2014 to the present.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-10).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/leaf-area-index-v2-0-300m)

## Layers

### LENGTH_AFTER

Script: `lafter.js`

Length of the semi-period after the dekadal date of the compositing window [days].

### LAI

Script: `lai.js`

LAI (Leaf Area Index) is defined as half the total area of green elements of the canopy per unit horizontal ground area. It is expressed in m²/m².

### LENGTH_BEFORE

Script: `lbefore.js`

Length of the semi-period before the dekadal date of the compositing window [days].

### NOBS

Script: `nobs.js`

Number of available valid instantaneous LAI values in the compositing window.

### RMSE on LAI

Script: `rmse.js`

RMSE is computed between the final dekadal LAI value and the available valid instantaneous values in the compositing window. It is expressed in [m²/m²].
