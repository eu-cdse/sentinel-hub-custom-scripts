---
title: CPMCE 10m Yearly (2017-present)
evalscripts:
    - main_crop_emergence.js
    - main_crop_emergence_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_MAIN-CROP-EMERGENCE_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_MAIN-CROP-EMERGENCE_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_MAIN-CROP-EMERGENCE_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Main Crop Emergence (CPMCE) raster product provides the emergence date of the main (annual) crop expressed in DOY (day of year). YYDOY where YY = last 2 digits of the year (e.g. 19 for 2019) and DOY is the day of the year (1-365).

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Main Crop Emergence

Script: `main_crop_emergence.js`

Provides at pan-European level the emergence date of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Main Crop Emergence Confidence Layer

Script: `main_crop_emergence_confidence_layer.js`

Confidence layer - a quality indicator for main crop emergence.
