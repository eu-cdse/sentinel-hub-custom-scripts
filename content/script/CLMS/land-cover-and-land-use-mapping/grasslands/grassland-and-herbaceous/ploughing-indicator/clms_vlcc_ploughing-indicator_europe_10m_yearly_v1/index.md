---
title: PLOUGH 10m Yearly (2017-present)
evalscripts:
    - ploughing_indicator.js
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
      datasetId: COPERNICUS_CLMS_VLCC_PLOUGHING-INDICATOR_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_PLOUGHING-INDICATOR_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_PLOUGHING-INDICATOR_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Ploughing indicator (PLOUGH) raster product continues the 2015 and 2018 PLOUGH Layer following a rolling archive principle by adding current information and removing historic years. It indicates the number of years since the last indication of ploughing within the permanent grassland area. PLOUGH is derived by taking into account the series of binary HER layers, the BVL classifications and HR VPP PPI (Plant Phenology Index) quantiles. BVL classes 4 (crop) and 7 (overlaying layer between herbaceous and crop) indicate a ploughing event. Low HR VPP PPI quantiles indicate low vegetation at a certain time of the year. For years with missing information (2016 and earlier) the ploughing information from the historic PLOUGH product is considered which causes some issues.

This dataset is provided annually starting in 2017 with 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Ploughing indicator

Script: `ploughing_indicator.js`

Provides at pan-European level in the spatial resolution of 10 m an indication on the number of years since a ploughing event for each pixel in the herbaceous cover. This dataset is auxiliary and is used in production of the Grassland status products to distinguish between temporary and permanent grasslands.
