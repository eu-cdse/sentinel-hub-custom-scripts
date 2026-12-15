---
title: TCPC 20m 3yearly
evalscripts:
    - tree_cover_presence_change.js
    - tree_cover_presence_change_confidence_layer.js
default:
    - default
domains:
    - forest
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 20m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_TREE-COVER-PRESENCE-CHANGE_EUROPE_20M_3YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_TREE-COVER-PRESENCE-CHANGE_EUROPE_20M_3YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_TREE-COVER-PRESENCE-CHANGE_EUROPE_20M_3YEARLY_V1
---

## General description of the script

The Copernicus High Resolution Layer Tree Cover Presence Change (TCPC) raster product provides information on the change between two reference years, and consists of 3 thematic classes (new tree cover / loss of tree cover / unchanged areas with tree cover). The class 255 = outside area is predefined by the 100m boundary layer and remains unchanged. This layer for previous reference year comparisons is called Tree Cover Change Mask (TCCM).

This collection currently includes two comparison periods: 2018–2021 and 2021–2024. Each product is referenced by 1 January of the last year of its comparison period (e.g. the 2021–2024 product is referenced by 2024-01-01). Refer to the tile/product name for the full year range it covers.

This dataset is provided in 20 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

The production of the high resolution forest layers was coordinated by the European Environment Agency (EEA) in the frame of the EU Copernicus programme. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Tree Cover Presence Change

Script: `tree_cover_presence_change.js`

Provides at pan-European level in the spatial resolution of 20 m information on tree cover extend changes in three thematic classes (new tree cover / loss of tree cover / unchanged areas with tree cover).

### Tree Cover Presence Change Confidence Layer

Script: `tree_cover_presence_change_confidence_layer.js`

Confidence layer - a quality indicator for tree cover presence change.
