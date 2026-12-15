---
title: CPSCT 10m Yearly (2017-present)
evalscripts:
    - secondary_crops_type.js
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
      datasetId: COPERNICUS_CLMS_VLCC_SECONDARY-CROP-TYPES_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_SECONDARY-CROP-TYPES_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_SECONDARY-CROP-TYPES_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Secondary Crop Type (CPSCT) raster product indicates if a cover crop was present within the respective calendar year and further segregates the types of cover crop into: short summer, long summer, short winter and long winter cover crop.

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Secondary Crops Type

Script: `secondary_crops_type.js`

Provides at pan-European level the type (4 categories) of the secondary crop season at a spatial resolution of 10 m and a MMU of 0.25 ha.
