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
            - Vegetation Properties
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_FCOVER_1KM_10DAILY
---

## General description of the script

FCOVER corresponds to the fraction of ground covered by green vegetation. It quantifies the spatial extent of the vegetation. Every 10-days estimates are available at global scale in the spatial resolution of about 1 km covering the period from 1999 to June 2020 from SPOT/VEGETATION and PROBA-V data.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/fraction-of-green-vegetation-cover-v2-0-1km)

## Layers

### FCOVER

Script: `fcover.js`

Fraction of green vegetation cover
