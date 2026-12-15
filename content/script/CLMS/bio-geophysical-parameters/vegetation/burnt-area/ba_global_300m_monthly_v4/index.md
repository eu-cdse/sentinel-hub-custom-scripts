---
title: Burnt Area 2018 - present (raster 300 m), global, monthly - version 4
evalscripts:
    - burned_fraction.js
    - classification_probability.js
    - day_of_burn.js
    - large_fraction_probability.js
default:
    - default
domains:
    - fire
    - disasters
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4
---

## General description of the script

Maps burn scars, surfaces which have been sufficiently affected by fire to display significant changes in the vegetation cover (destruction of dry material, reduction or loss of green material) and in the ground surface (temporarily darker because of ash).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/burnt-area-v4-monthly-300m)

## Layers

### BF

Script: `burned_fraction.js`

Fraction of pixel surface affected by fire at the day of the burn detection

### CP

Script: `classification_probability.js`

Probability that the burn detection corresponds to an actual burn

### DOB

Script: `day_of_burn.js`

Day of burn in year (1-366), no burn (0) or flag (<0)

### LFP

Script: `large_fraction_probability.js`

Probability that the fractional burned area is above 0.1
