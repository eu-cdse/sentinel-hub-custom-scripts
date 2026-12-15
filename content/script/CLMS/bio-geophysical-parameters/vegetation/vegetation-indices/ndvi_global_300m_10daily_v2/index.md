---
title: NDVI 300m 10-daily V2
evalscripts:
    - ndvi.js
    - nobs.js
    - ndvi_uncertainty.js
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
      datasetId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_NDVI_300M_10DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_NDVI_300M_10DAILY_V2
---

## General description of the script

Provides information on the Normalized Difference Vegetation Index, a spectral index quantifying the amount and vigour of vegetation. Every 10-days, estimates are available at global scale, at a spatial resolution of ~300m.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2025-12-21 – 2025-12-31 is referenced by 2025-12-21).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/normalised-difference-vegetation-index-v2-0-300m)

## Layers

### NDVI

Script: `ndvi.js`

The Normalized Difference Vegetation Index is a spectral index indicating the greenness of the vegetation.

### NOBS

Script: `nobs.js`

Number of clear-sky surface reflectance used for the inversion of the bidirectional reflectance distribution function.

### NDVI Uncertainty

Script: `ndvi_uncertainty.js`

Uncertainty of the NDVI is calculated by propagating the uncertainties associated to the model parameters resulting from the inversion of the bidirectional reflectance distribution function.
