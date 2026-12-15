---
title: UA BBH 3-yearly 2021
evalscripts:
    - building_heights.js
default:
    - default
domains:
    - urban
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_UA_BUILDING-HEIGHT_EUROPE_10M_3YEARLY_V1_2021
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_UA_BUILDING-HEIGHT_EUROPE_10M_3YEARLY_V1_2021
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_UA_BUILDING-HEIGHT_EUROPE_10M_3YEARLY_V1_2021
---

## General description of the script

Urban Atlas Building Block Height 2021 is a 10 m high resolution raster layer containing height information generated for selected cities and urban areas as part of the Urban atlas suite of products. Height information is based on satellite information and derived datasets like the digital surface model, the digital terrain model and the normalized digital surface model (DSM).

[Official documentation](https://land.copernicus.eu/en/products/urban-atlas)

## Layers

### Building Height, 3-yearly, 2021

Script: `building_heights.js`

Provides height information in the spatial resolution of 10 m for core urban areas in selected cities across Europe for the 2021 reference year. The dataset is available as raster data.
