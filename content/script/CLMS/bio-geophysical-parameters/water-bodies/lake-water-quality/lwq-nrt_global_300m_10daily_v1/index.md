---
title: LWQ NRT 300m 10-daily V1
evalscripts:
    - RW1020.js
    - RW400.js
    - RW412.js
    - RW443.js
    - RW490.js
    - RW510.js
    - RW560.js
    - RW620.js
    - RW665.js
    - RW674.js
    - RW681.js
    - RW709.js
    - RW754.js
    - RW760.js
    - RW764.js
    - RW767.js
    - RW779.js
    - RW865.js
    - RW885.js
    - RW900.js
    - RW940.js
    - TMEAN.js
    - TSI.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1
---

## General description of the script

Provides semi-continuous observations for a large number of medium and large-sized lakes.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2024-10-21 – 2024-10-31 is referenced by 2024-10-21).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-water-quality-offline-v1-0-300m)

## Layers

### RW1020

Script: `RW1020.js`

Fully normalised water-leaving reflectance

### RW400

Script: `RW400.js`

Fully normalised water-leaving reflectance

### RW412

Script: `RW412.js`

Fully normalised water-leaving reflectance

### RW443

Script: `RW443.js`

Fully normalised water-leaving reflectance

### RW490

Script: `RW490.js`

Fully normalised water-leaving reflectance

### RW510

Script: `RW510.js`

Fully normalised water-leaving reflectance

### RW560

Script: `RW560.js`

Fully normalised water-leaving reflectance

### RW620

Script: `RW620.js`

Fully normalised water-leaving reflectance

### RW665

Script: `RW665.js`

Fully normalised water-leaving reflectance

### RW674

Script: `RW674.js`

Fully normalised water-leaving reflectance

### RW681

Script: `RW681.js`

Fully normalised water-leaving reflectance

### RW709

Script: `RW709.js`

Fully normalised water-leaving reflectance

### RW754

Script: `RW754.js`

Fully normalised water-leaving reflectance

### RW760

Script: `RW760.js`

Fully normalised water-leaving reflectance

### RW764

Script: `RW764.js`

Fully normalised water-leaving reflectance

### RW767

Script: `RW767.js`

Fully normalised water-leaving reflectance

### RW779

Script: `RW779.js`

Fully normalised water-leaving reflectance

### RW865

Script: `RW865.js`

Fully normalised water-leaving reflectance

### RW885

Script: `RW885.js`

Fully normalised water-leaving reflectance

### RW900

Script: `RW900.js`

Fully normalised water-leaving reflectance

### RW940

Script: `RW940.js`

Fully normalised water-leaving reflectance

### TMEAN

Script: `TMEAN.js`

Mean turbidity

### TSI

Script: `TSI.js`

Mean of total suspended matter
