---
title: GRA 100m Yearly (2017-present)
evalscripts:
    - grassland.js
default:
    - default
domains:
    - agriculture
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Grassland (GRA) raster product provides a binary status layer of grassland/non-grassland mask. This grassy and non-woody vegetation baseline product includes all kinds of grasslands: managed grassland, semi-natural grassland and natural grassy vegetation. It does not include temporary grasslands, which are masked out using the corresponding Ploughing indicator (PLOUGH), indicating on the number of years since a pixel was last ploughed. In the 100 meter raster product, the number of Grassland pixels are counted and the percentages stored in each 100 meter cell. The class 255 = outside area is predefined by the 100m boundary layer and remains unchanged.

This dataset is provided annually starting in 2017 with 100 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Grassland

Script: `grassland.js`

Provides at pan-European level in the spatial resolution of 100 m the percentage of grassland coverage within each 100 m cell.
