---
title: CPFLD 10m Yearly (2017-present)
evalscripts:
    - fallow_land_duration.js
    - fallow_land_duration_confidence_layer.js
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
      datasetId: COPERNICUS_CLMS_VLCC_FALLOW-LAND-DURATION_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_FALLOW-LAND-DURATION_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_FALLOW-LAND-DURATION_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Fallow Land Duration (CPFLD) raster product provides information on the duration of fallow land periods, expressed in days, over a five-year period.

This dataset is provided annually, the first product covering 2017–2021, with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Croplands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

Each product covers 5 years and is referenced by 1 January of its last year (e.g. 2020–2024 is referenced by 2024-01-01). The first product is referenced by 2021-01-01.

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Fallow Land Duration

Script: `fallow_land_duration.js`

Provides at pan-European level the duration of the fallow land period over a five-year period at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Fallow Land Duration Confidence Layer

Script: `fallow_land_duration_confidence_layer.js`

Confidence layer - a quality indicator for fallow land duration.
