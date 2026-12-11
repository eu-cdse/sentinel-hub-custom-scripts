---
title: LWQ NRT 300m 10-daily V2
evalscripts:
    - CHLA.js
    - FCBPROB.js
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
    - RW779.js
    - RW885.js
    - RW900.js
    - TMEAN.js
    - TSI.js
    - TSMMEAN.js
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
      datasetId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Lake Water Quality
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2
---

## General description of the script

Provides semi-continuous observations for a large number of medium and large-sized lakes.

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-water-quality-near-real-time-v2-0-300m)

## Layers

### CHLAMEAN

Script: `CHLA.js`

Mean of chlorophyll a concentration

### FCBPROB

Script: `FCBPROB.js`

Probability of floating cyanobacteria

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

### RW779

Script: `RW779.js`

Fully normalised water-leaving reflectance

### RW885

Script: `RW885.js`

Fully normalised water-leaving reflectance

### RW900

Script: `RW900.js`

Fully normalised water-leaving reflectance

### TMEAN

Script: `TMEAN.js`

Mean turbidity

### TSI

Script: `TSI.js`

Trophic State Index

### TSMMEAN

Script: `TSMMEAN.js`

Mean of total suspended matter
