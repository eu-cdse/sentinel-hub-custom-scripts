---
title: FAPAR 2014-2026 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - fapar.js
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
      datasetId: COPERNICUS_CLMS_FAPAR_300M_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_FAPAR_300M_10DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FAPAR_300M_10DAILY
---

## General description of the script

Quantifies the fraction of the solar radiation absorbed by live plants for photosynthesis. Every 10-days estimates are available in near real time at global scale in the spatial resolution of about 300 m from January 2014 to June 2020 based upon PROBA-V data with version 1.0 and from July 2020 to February 2026 based upon Sentinel-3/OLCI data with version 1.1.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-02-21 – 2026-02-28 is referenced by 2026-02-28).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-absorbed-photosynthetically-active-radiation-v1-0-300m)

## Layers

### FAPAR

Script: `fapar.js`

Fraction of Absorbed Photosynthetically Active Radiation
