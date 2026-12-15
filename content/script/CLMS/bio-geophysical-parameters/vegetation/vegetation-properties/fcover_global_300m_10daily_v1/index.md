---
title: FCOVER 2014-2026 (raster 300 m), global, 10-daily – version 1
evalscripts:
    - fcover.js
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
      datasetId: COPERNICUS_CLMS_FCOVER_300M_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_FCOVER_300M_10DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FCOVER_300M_10DAILY
---

## General description of the script

Corresponds to the fraction of ground covered by green vegetation. It quantifies the spatial extent of the vegetation. Every 10-days estimates are available in near real time at global scale in the spatial resolution of about 300 m from January 2014 to June 2020 based upon PROBA-V data with version 1.0 and from July 2020 to February 2026 based upon Sentinel-3/OLCI data with version 1.1.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2026-02-21 – 2026-02-28 is referenced by 2026-02-28).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-green-vegetation-cover-v1-0-300m)

## Layers

### FCOVER

Script: `fcover.js`

Fraction of green vegetation cover
