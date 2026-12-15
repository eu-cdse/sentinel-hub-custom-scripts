---
title: FCOVER 1999-2020 (raster 1 km), global, 10-daily – version 2
evalscripts:
    - fcover.js
default:
    - default
domains:
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_FCOVER_1KM_10DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FCOVER_1KM_10DAILY
---

## General description of the script

FCOVER corresponds to the fraction of ground covered by green vegetation. It quantifies the spatial extent of the vegetation. Every 10-days estimates are available at global scale in the spatial resolution of about 1 km covering the period from 1999 to June 2020 from SPOT/VEGETATION and PROBA-V data.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2020-06-21 – 2020-06-30 is referenced by 2020-06-30).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-green-vegetation-cover-v2-0-1km)

## Layers

### FCOVER

Script: `fcover.js`

Fraction of green vegetation cover
