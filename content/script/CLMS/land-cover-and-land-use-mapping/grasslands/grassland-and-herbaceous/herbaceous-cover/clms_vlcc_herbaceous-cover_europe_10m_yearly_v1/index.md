---
title: HER 10m Yearly (2017-present)
evalscripts:
    - herbaceous_cover.js
default:
    - default
domains:
    - agriculture
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_HERBACEOUS-COVER_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_HERBACEOUS-COVER_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_HERBACEOUS-COVER_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Herbaceous cover (HER) raster product provides a basic land cover classification with 2 thematic classes (temporal and permanent herbaceous / non-herbaceous). The production of the herbaceous layer is primarily based on the probability estimates obtained from the Base Vegetation Layer (BVL) which also serves to harmonize the different vegetated HRL products (Grasslands, Tree Cover and Forests, Croplands). HER is further used as input for the Grassland status layer (GRA) extracting the permanent herbaceous in combination with the Ploughing indicator (PLOUGH).

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Herbaceous cover

Script: `herbaceous_cover.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification with two thematic classes (herbaceous / non-herbaceous).
