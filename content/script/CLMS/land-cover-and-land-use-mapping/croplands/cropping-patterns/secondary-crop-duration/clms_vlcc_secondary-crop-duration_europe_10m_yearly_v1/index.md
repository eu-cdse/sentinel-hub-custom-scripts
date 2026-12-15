---
title: CPSCD 10m Yearly (2017-present)
evalscripts:
    - secondary_crops_duration_.js
    - secondary_crops_duration_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_SECONDARY-CROP-DURATION_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_SECONDARY-CROP-DURATION_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_SECONDARY-CROP-DURATION_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Secondary Crop Duration (CPSCD) raster product provides the duration (in days) of the cover crop season (can exceed the calendar year).

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Secondary Crop Duration

Script: `secondary_crops_duration_.js`

Provides at pan-European level the duration of the secondary crop season at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Secondary Crop Duration Confidence Layer

Script: `secondary_crops_duration_confidence_layer.js`

Confidence layer - a quality indicator for secondary crops duration.
