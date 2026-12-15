---
title: CTY 10m Yearly (2017-present)
evalscripts:
    - crop_types.js
    - crop_types_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_CROP-TYPES_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_CROP-TYPES_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_CROP-TYPES_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Crop Types (CTY) raster product provides high resolution crop type classification for 17 classes of both arable and permanent crops accross the EEA38 extent. Using both Sentinel-1 and Sentiel-2, the model is finetuned to first map the crop field boundaries, and then determine the main crop for each field.

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union's Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Crop Types

Script: `crop_types.js`

Provides at pan-European level a classification of cropland into one of the 19 crop type classes at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Crop Types Confidence Layer

Script: `crop_types_confidence_layer.js`

Confidence layer - a quality indicator for crop types.
