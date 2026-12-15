---
title: WIC S1+S2 Europe 20m Daily V1
evalscripts:
    - wic.js
    - wic-qa.js
default:
    - default
domains:
    - water
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 20m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1-S2_EUROPE_UTM_20M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1-S2_EUROPE_UTM_20M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1-S2_EUROPE_UTM_20M_DAILY_V1
---

## General description of the script

The **Water and Ice Cover by Sentinel-1 and Sentinel-2 (WIC S1+S2)** product shows which river and lake areas are covered by ice, with or without snow. It combines data from two types of instruments acquired on the same day to increase coverage and reduce missing information. It uses water/ice cover information derived from **Sentinel-2** optical images (WIC S2), and from **Sentinel-1** radar data (WIC S1).

The product is generated in near real-time at European scale, with a spatial resolution of **20 m x 20 m**.

**Data availability**: from 2016 to the present.

More information [here](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily)

## Layers

### WIC

Script: `wic.js`

Water and ice cover classification from Sentinel-2 (optical) or Sentinel-1 (radar) imagery within water bodies defined by the input water mask. The primary classes are open water (1), snow-covered or snow-free ice (100), and other features (254), which include land, vegetation, salt seas, and other surface types. When classification is not possible, specific values indicate radar-related limitations (shadow, layover, foreshortening - 200), cloud or cloud shadow in optical images (205), or no data (255).

### WIC-QA

Script: `wic-qa.js`

Quality layer providing basic assessment of the Water/Ice Cover layer.
