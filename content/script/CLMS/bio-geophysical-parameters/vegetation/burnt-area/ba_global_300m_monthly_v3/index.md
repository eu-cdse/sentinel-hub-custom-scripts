---
title: Burnt Area 2019 - 2025 (raster 300 m), global, monthly - version 3.1
evalscripts:
    - day_of_burn.js
default:
    - default
domains:
    - fire
    - disasters
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_BURNT_AREA_MONTHLY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_BURNT_AREA_MONTHLY
---

## General description of the script

Maps burn scars, surfaces which have been sufficiently affected by fire to display significant changes in the vegetation cover (destruction of dry material, reduction or loss of green material) and in the ground surface (temporarily darker because of ash).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/burnt-area-v3-1-monthly-300m)

## Layers

### Burn Scar

Script: `day_of_burn.js`

Burned area
