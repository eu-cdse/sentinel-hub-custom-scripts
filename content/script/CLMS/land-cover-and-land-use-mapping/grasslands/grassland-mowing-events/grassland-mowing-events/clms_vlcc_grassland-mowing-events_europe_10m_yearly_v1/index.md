---
title: GRAME 10m Yearly (2017-present)
evalscripts:
    - grassland_mowing_events.js
    - grassland_mowing_events_confidence_layer.js
default:
    - default
domains:
    - agriculture
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-EVENTS_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-EVENTS_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-EVENTS_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Grassland Mowing Events (GRAME) raster product provides a basic land cover classification containing respectively the number of grassland mowing events within the detected Herbaceous cover layer (temporal and permanent grassland)) with a Minimum Mapping Unit (MMU) of 0.25 ha. The GRAME product will flag and map the number of mowing events (1, 2, 3, or 4+) on temporary or permanent grassland detected per year.

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service. Confidence layer available for the dataset.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Grassland Mowing Events

Script: `grassland_mowing_events.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the number of grassland mowing events (GRAME) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Grassland Mowing Events Confidence Layer

Script: `grassland_mowing_events_confidence_layer.js`

Confidence layer - a quality indicator for grassland mowing events.
