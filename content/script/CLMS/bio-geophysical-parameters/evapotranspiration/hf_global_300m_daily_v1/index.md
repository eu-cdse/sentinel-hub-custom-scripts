---
title: Heat Flux 2025-present (raster 300 m), global, daily – version 1
evalscripts:
    - htsebpt.js
    - letsebpt.js
default:
    - default
domains:
    - vegetation
    - water
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1
---

## General description of the script

Provides latent and sensible heat fluxes with one auxiliary information. Estimates are provided for each Sentinel-3 overpass in near real time at global scale in the spatial resolution of about 300 m from November 2025 onwards in version 1.0.

[Official documentation](https://land.copernicus.eu/en/products/evapotranspiration/heat-flux-2025-present-raster-300-m-global-daily-version-1)

## Layers

### H-TSEBPT

Script: `htsebpt.js`

Sensible heat flux calculated by the TSEB-PT model. Unit: W/m²

### LE-TSEBPT

Script: `letsebpt.js`

Latent heat flux calculated by the TSEB-PT model. Unit: W/m²
