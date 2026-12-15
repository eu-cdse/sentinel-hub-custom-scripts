---
title: GRAC 20m 3yearly
evalscripts:
    - grassland_change.js
    - grassland_change_confidence_layer.js
default:
    - default
domains:
    - agriculture
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 20m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_GRASSLAND-CHANGE_EUROPE_20M_3YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_GRASSLAND-CHANGE_EUROPE_20M_3YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_GRASSLAND-CHANGE_EUROPE_20M_3YEARLY_V1
---

## General description of the script

The High Resolution Layer Grassland Change (GRAC) raster product at 20m resolution provides information on changes in grassland vegetation cover between two reference years. The thematic classes indicate all non-grassland areas, grassland gain and grassland loss, unchanged grassland in both years and unverified grassland gain and loss areas.

This collection currently includes two comparison periods: 2018–2021 and 2021–2024. Each product is referenced by 1 January of the last year of its comparison period (e.g. the 2021–2024 product is referenced by 2024-01-01). Refer to the tile/product name for the full year range it covers.

This dataset is provided in 20 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Grassland Change

Script: `grassland_change.js`

Provides at pan-European level in the spatial resolution of 20 m information on changes in grassland vegetation cover between two reference years.

### Grassland Change Confidence Layer

Script: `grassland_change_confidence_layer.js`

Confidence layer - a quality indicator for grassland change.
