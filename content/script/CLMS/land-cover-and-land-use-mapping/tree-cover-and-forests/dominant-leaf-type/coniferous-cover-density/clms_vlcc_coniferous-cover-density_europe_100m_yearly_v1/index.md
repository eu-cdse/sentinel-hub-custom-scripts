---
title: CCD 100m Yearly (2018-present)
evalscripts:
    - coniferous_cover_density.js
default:
    - default
domains:
    - forest
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_CONIFEROUS-COVER-DENSITY_EUROPE_100M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_CONIFEROUS-COVER-DENSITY_EUROPE_100M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_CONIFEROUS-COVER-DENSITY_EUROPE_100M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Coniferous Cover Density (CCD) dataset provides information on the percentage of coniferous pixels at 100m spatial resolution, and is derived through aggregation of the 10m DLT for the respective reference year. Within each cell the number of coniferous pixels are counted and the percentages stored into in the 100m pixel of the CCD. The class 255 = outside area is predefined by the 100m boundary layer and remains unchanged.

This dataset is provided annually starting with 2018 in 100 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Tree Cover and Forest product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-forests-and-tree-cover)

## Layers

### Coniferous Cover Density

Script: `coniferous_cover_density.js`

Provides at pan-European level in the spatial resolution of 100 m information on the coniferous cover density.
