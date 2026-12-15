---
title: SWI 1km daily V3
evalscripts:
    - swi_t_2.js
    - swi_t_5.js
    - swi_t_10.js
    - swi_t_15.js
    - swi_t_20.js
    - swi_t_40.js
    - swi_t_60.js
    - swi_t_100.js
default:
    - default
domains:
    - water
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SWI_1KM_DAILY_V3
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SWI_1KM_DAILY_V3
---

## General description of the script

Soil Water Index is provided daily at global scale, at a spatial resolution of ~1 km, with different T-values representing different soil depth integration times.

[Official documentation](https://land.copernicus.eu/en/products/soil-moisture/daily-soil-water-index-global-1km-v3)

## Layers

### SWI T=2

Script: `swi_t_2.js`

Soil Water Index with characteristic time length T=2 days, expressed as degree of saturation (%).

### SWI T=5

Script: `swi_t_5.js`

Soil Water Index with characteristic time length T=5 days, expressed as degree of saturation (%).

### SWI T=10

Script: `swi_t_10.js`

Soil Water Index with characteristic time length T=10 days, expressed as degree of saturation (%).

### SWI T=15

Script: `swi_t_15.js`

Soil Water Index with characteristic time length T=15 days, expressed as degree of saturation (%).

### SWI T=20

Script: `swi_t_20.js`

Soil Water Index with characteristic time length T=20 days, expressed as degree of saturation (%).

### SWI T=40

Script: `swi_t_40.js`

Soil Water Index with characteristic time length T=40 days, expressed as degree of saturation (%).

### SWI T=60

Script: `swi_t_60.js`

Soil Water Index with characteristic time length T=60 days, expressed as degree of saturation (%).

### SWI T=100

Script: `swi_t_100.js`

Soil Water Index with characteristic time length T=100 days, expressed as degree of saturation (%).
