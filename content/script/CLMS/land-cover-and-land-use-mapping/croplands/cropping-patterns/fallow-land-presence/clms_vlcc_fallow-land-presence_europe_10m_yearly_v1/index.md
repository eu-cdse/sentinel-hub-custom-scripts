---
title: CPFLP 10m Yearly (2017-present)
evalscripts:
    - fallow_presence.js
    - fallow_confidence.js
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
      datasetId: COPERNICUS_CLMS_VLCC_FALLOW-LAND-PRESENCE_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_FALLOW-LAND-PRESENCE_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_FALLOW-LAND-PRESENCE_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Cropping Patterns - Fallow Land Presence (CPFLP) raster product provides the yearly fallow land classification indicating if arable land has been left fallow in the respective calendar year.
This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.
High Resolution Layer Croplands product is part of the European Union's Copernicus Land Monitoring Service. Confidence layer available for the dataset.
This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-croplands)

## Layers

### Fallow Land Presence

Script: `fallow_presence.js`

Provides at pan-European level a classification of the presence of fallow land over annual cropland area at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Fallow Land Presence Confidence Layer

Script: `fallow_confidence.js`

Confidence layer - a quality indicator for fallow land presence.
