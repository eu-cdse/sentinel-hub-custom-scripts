---
title: LWQ NRT 100m 10-daily V1
evalscripts:
    - RW1375.js
    - RW1610.js
    - RW2190.js
    - RW443.js
    - RW490.js
    - RW560.js
    - RW665.js
    - RW705.js
    - RW740.js
    - RW783.js
    - RW842.js
    - RW865.js
    - RW945.js
    - TMEAN.js
    - TSI.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1
---

## General description of the script

Provides semi-continuous observations for a large number of medium and large-sized lakes.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2024-11-21 – 2024-11-30 is referenced by 2024-11-21).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-water-quality-v1-0-100m)

## Layers

### RW1375

Script: `RW1375.js`

Fully normalised water-leaving reflectance

### RW1610

Script: `RW1610.js`

Fully normalised water-leaving reflectance

### RW2190

Script: `RW2190.js`

Fully normalised water-leaving reflectance

### RW443

Script: `RW443.js`

Fully normalised water-leaving reflectance

### RW490

Script: `RW490.js`

Fully normalised water-leaving reflectance

### RW560

Script: `RW560.js`

Fully normalised water-leaving reflectance

### RW665

Script: `RW665.js`

Fully normalised water-leaving reflectance

### RW705

Script: `RW705.js`

Fully normalised water-leaving reflectance

### RW740

Script: `RW740.js`

Fully normalised water-leaving reflectance

### RW783

Script: `RW783.js`

Fully normalised water-leaving reflectance

### RW842

Script: `RW842.js`

Fully normalised water-leaving reflectance

### RW865

Script: `RW865.js`

Fully normalised water-leaving reflectance

### RW945

Script: `RW945.js`

Fully normalised water-leaving reflectance

### TMEAN

Script: `TMEAN.js`

Mean turbidity

### TSI

Script: `TSI.js`

Mean of total suspended matter
