---
title: Lake Ice Extent global 500m version 2
evalscripts:
    - lie.js
default:
    - default
domains:
    - water
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 500m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LIE_500M_DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - River and Lake Ice Extent
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LIE_500M_DAILY_V2
---

## General description of the script

On a daily basis classifies pixels in Global freshwater bodies into 1) Snow-covered ice, 2) Partially snow-covered or snow-free ice, 3) Open water, and 4) Cloud. The data is updated in near-real time with the spatial resolution of 500 m and with a temporal extent from July 2025 to present

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-ice-extent-global-500m_v2)

## Layers

### LIE

Script: `lie.js`

A classification of lake ice state, with the following classes: Snow-covered ice, Partially snow-covered or snow-free ice, Open water, Cloud.
