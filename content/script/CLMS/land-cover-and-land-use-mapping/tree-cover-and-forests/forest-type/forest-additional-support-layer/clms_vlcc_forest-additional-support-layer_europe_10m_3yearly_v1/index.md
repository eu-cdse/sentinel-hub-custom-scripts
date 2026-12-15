---
title: FADSL 10m 3-yearly (2018-2021)
evalscripts:
    - forest_additional_support_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_FOREST-ADDITIONAL-SUPPORT-LAYER_EUROPE_10M_3YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_FOREST-ADDITIONAL-SUPPORT-LAYER_EUROPE_10M_3YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_FOREST-ADDITIONAL-SUPPORT-LAYER_EUROPE_10M_3YEARLY_V1
---

## General description of the script

The High Resolution Layer Forest Additional Support Layer (FADSL) provides information on trees under agricultural use or in urban context to be excluded from the Forest Type (FTY) product and at 10m spatial resolution. The derivation of Forest Additional Support Layer (FADSL) is based on the spatial intersection of the 10m DLT and TCD layers with CORINE Land Cover (CLC) 2018 and HRL Imperviousness Degree 2018 with 10 m spatial resolution; TCD range of 10-100%; with a MMW of 10m and no MMU (pixel base).
This dataset is provided on a 3-yearly frequency in 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.
High Resolution Layer Tree Cover and Forest product is part of the European Union’s Copernicus Land Monitoring Service.
This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Forest Additional Support Layer

Script: `forest_additional_support_layer.js`

Provides auxiliary information in the spatial resolution of 10 m on the trees in agricultural use and urban context, used for production of the Forest Type dataset for the 2021 reference year. Data is sourced from Corine Land Cover and High Resolution Layer Imperviousness.
