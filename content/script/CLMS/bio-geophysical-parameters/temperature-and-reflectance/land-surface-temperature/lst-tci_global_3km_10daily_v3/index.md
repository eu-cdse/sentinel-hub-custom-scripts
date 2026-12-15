---
title: LST TCI 3km 10-daily V3
evalscripts:
    - median.js
    - tci.js
    - fobs.js
default:
    - default
domains:
    - climate
    - atmosphere
data-sources:
    - CLMS
resolutions:
    - 3km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3
---

## General description of the script

Provides Land Surface Temperature estimates at global scale, at a spatial resolution of ~3 km. More information here.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-01).

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/10daily-land-surface-temperature-synthesis-global-v3-0-3km)

## Layers

### LST Synthesis Median

Script: `median.js`

Median of Land Surface Temperature observed during the 10-days period, regardless the time of the day. Expressed in Kelvin.

### LST TCI

Script: `tci.js`

Thermal Condition Index for the compositing period, estimated using LST observations around local solar noon.

### Fraction of valid observations

Script: `fobs.js`

Fraction of valid observations as used to calculate the minimum, median and maximum temperature values, regardless the time of the day.
