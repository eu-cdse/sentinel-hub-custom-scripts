---
title: FTY 10m 3yearly (2018-present)
evalscripts:
    - forest_type.js
default:
    - default
domains:
    - forest
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_FOREST-TYPE_EUROPE_10M_3YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_FOREST-TYPE_EUROPE_10M_3YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_FOREST-TYPE_EUROPE_10M_3YEARLY_V1
---

## General description of the script

The High Resolution Layer Forest Type (FTY) provides a forest classification with 3 thematic classes (all non-forest areas / broadleaved forest / coniferous forest) at 10m spatial resolution and with a Minimum Mapping Unit (MMU) of 0.5 ha. This raster layer is largely following the FAO (Food and Agriculture Organisation of the United Nations) forest definition with tree covered areas in agricultural and urban context excluded using the respective Forest Additional Support Layer (FADSL).

This dataset is provided on a 3-yearly frequency in 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Tree Cover and Forest product is part of the European Union's Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Forest Type

Script: `forest_type.js`

Provides at pan-European level in the spatial resolution of 10 m a forest classification with 3 thematic classes (all non-forest areas / broadleaved forest / coniferous forest).
