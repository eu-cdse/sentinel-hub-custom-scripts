---
title: LST Daily Cycle 3km 10-daily V3
evalscripts:
    - lst_minimum.js
    - lst_median.js
    - lst_maximum.js
    - fraction_of_valid_observations.js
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
      datasetId: COPERNICUS_CLMS_LST-DAILY-CYCLE_GLOBAL_3KM_10DAILY_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Land Surface Temperature
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LST-DAILY-CYCLE_GLOBAL_3KM_10DAILY_V3
---

## General description of the script

Provides Land Surface Temperature estimates at global scale, at a spatial resolution of ~3 km. More information here.

[Official documentation](https://land.copernicus.eu/en/products/temperature-and-reflectance/daily-land-surface-temperature-global-v3-0-3km)

## Layers

### LST Minimum

Script: `lst_minimum.js`

Minimum of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.

### LST Median

Script: `lst_median.js`

Median of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.

### LST Maximum

Script: `lst_maximum.js`

Maximum of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.

### Fraction of valid observations

Script: `fraction_of_valid_observations.js`

Fraction of valid observations as used to calculate the minimum, median and maximum temperature values, per hour.
