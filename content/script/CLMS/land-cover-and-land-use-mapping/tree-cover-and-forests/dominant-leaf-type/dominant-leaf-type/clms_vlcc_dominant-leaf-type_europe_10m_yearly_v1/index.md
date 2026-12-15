---
title: DLT 10m Yearly (2018-present)
evalscripts:
    - dominant_leaf_type.js
    - dominant_leaf_type_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_DOMINANT-LEAF-TYPE_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_DOMINANT-LEAF-TYPE_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_DOMINANT-LEAF-TYPE_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Dominant Leaf Type (DLT) raster product provides a basic land cover classification with 3 thematic classes (all non-tree covered areas, broadleaved and coniferous).

This dataset is provided annually starting with 2018 in 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Tree Cover and Forest product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Dominant Leaf Type

Script: `dominant_leaf_type.js`

Provides at pan-European level in the spatial resolution of 10 m information on the dominant leaf type (broadleaved or coniferous).

### Dominant Leaf Type Confidence Layer

Script: `dominant_leaf_type_confidence_layer.js`

Confidence layer - a quality indicator for dominant leaf type.
