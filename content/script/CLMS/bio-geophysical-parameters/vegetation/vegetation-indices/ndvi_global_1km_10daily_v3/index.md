---
title: NDVI 1km 10-daily V3
evalscripts:
    - ndvi.js
    - ndvi_uncertainty.js
    - nobs.js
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
      datasetId: COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Indices
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL
---

## General description of the script

Provides the Normalized Difference Vegetation Index, a spectral index quantifying the amount and vigour of vegetation. Every 10-days, estimates are available at global scale, at a spatial resolution of ~1km from January 1999 to June 2020.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/normalised-difference-vegetation-index-v3-0-1km)

## Layers

### NDVI

Script: `ndvi.js`

The Normalized Difference Vegetation Index is a spectral index indicating the greenness of the vegetation.

### NDVI Uncertainty

Script: `ndvi_uncertainty.js`

Uncertainty of the NDVI is calculated by propagating the uncertainties associated to the model parameters resulting from the inversion of the bidirectional reflectance distribution function.

### NOBS

Script: `nobs.js`

Number of clear-sky surface reflectance used for the inversion of the bidirectional reflectance distribution function.
