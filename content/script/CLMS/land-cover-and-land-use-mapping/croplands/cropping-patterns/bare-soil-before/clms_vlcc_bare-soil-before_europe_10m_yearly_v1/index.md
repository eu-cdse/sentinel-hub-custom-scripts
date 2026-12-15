---
title: CPBSB 10m Yearly (2017-present)
evalscripts:
    - bare_soil_before.js
    - bare_soil_before_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_BARE-SOIL-BEFORE_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_BARE-SOIL-BEFORE_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_BARE-SOIL-BEFORE_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Bare Soil Before (CPBSB) raster product provides the bare soil period (in days) before the emergence of the main annual crop. Note that the bare soil period cannot transcend the calendar year for which the product is generated.

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Bare Soil Before

Script: `bare_soil_before.js`

Provides at pan-European level the duration of the bare soil period before the start of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Bare Soil Before Confidence Layer

Script: `bare_soil_before_confidence_layer.js`

Confidence layer - a quality indicator for bare soil before.
