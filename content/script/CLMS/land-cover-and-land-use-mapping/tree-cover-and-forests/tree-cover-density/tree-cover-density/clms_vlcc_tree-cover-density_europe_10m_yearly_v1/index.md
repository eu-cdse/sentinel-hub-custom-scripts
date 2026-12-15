---
title: TCD 10m Yearly (2018-present)
evalscripts:
    - tree_cover_density.js
    - tree_cover_density_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_TREE-COVER-DENSITY_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_TREE-COVER-DENSITY_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_TREE-COVER-DENSITY_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Tree Cover Density (TCD) dataset provides information on the proportional crown coverage per pixel at 10 meter spatial resolution and ranges from 0% (all non-tree covered areas) to 100%, whereby Tree Cover Density is defined as the "vertical projection of tree crowns to a horizontal earth’s surface“.

This dataset is provided annually starting with 2018 in 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Tree Cover and Forest product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs).

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Tree Cover Density

Script: `tree_cover_density.js`

Provides at pan-European level in the spatial resolution of 10 m the level of tree cover density in a range from 0% to 100%.

### Tree Cover Density Confidence Layer

Script: `tree_cover_density_confidence_layer.js`

Confidence layer - a quality indicator for tree cover density.
