---
title: LST Daily Cycle 2021-2026 (raster 5 km), global, 10-daily – version 2
evalscripts:
    - MEDIAN.js
    - FOBS.js
    - MIN.js
    - MAX.js
default:
    - default
domains:
    - climate
    - atmosphere
data-sources:
    - CLMS
resolutions:
    - 5km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2
---

## General description of the script

Provides a statistical overview of the land surface temperature daily cycle for each 10-day compositing period and every geostationary sensor image pixel.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2026-05-21 – 2026-05-31 is referenced by 2026-05-21).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/10-daily-land-surface-temperature-daily-cycle-global-v2-0-5km)

## Layers

### MEDIAN

Script: `MEDIAN.js`

Median LST values observed during the 10-day compositing period

### FOBS

Script: `FOBS.js`

Fraction of valid observations

### MIN

Script: `MIN.js`

Minimum LST values observed during the 10-day compositing period

### MAX

Script: `MAX.js`

Maximum LST values observed during the 10-day compositing period
