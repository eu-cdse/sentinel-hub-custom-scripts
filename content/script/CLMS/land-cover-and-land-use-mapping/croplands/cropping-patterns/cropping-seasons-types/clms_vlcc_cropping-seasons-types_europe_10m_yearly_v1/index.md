---
title: CPCST 10m Yearly (2017-present)
evalscripts:
    - cropping_seasons_types_over_3_years.js
default:
    - default
domains:
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_CROPPING-SEASONS-TYPES_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_CROPPING-SEASONS-TYPES_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_CROPPING-SEASONS-TYPES_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Cropping Seasons Types (CPCSY) raster product provides the number of different crop types grown in a 3-year period [0-3] (excluding cover crops).

This dataset is provided annually, the first product covering 2017–2019, with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

Each product covers 3 years and is referenced by 1 January of its last year (e.g. 2022–2024 is referenced by 2024-01-01). The first product is referenced by 2019-01-01.

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Cropping Seasons Types over 3 years

Script: `cropping_seasons_types_over_3_years.js`

Provides at pan-European level the annual crop type diversity over a three-year period at a spatial resolution of 10 m and a MMU of 0.25 ha.
