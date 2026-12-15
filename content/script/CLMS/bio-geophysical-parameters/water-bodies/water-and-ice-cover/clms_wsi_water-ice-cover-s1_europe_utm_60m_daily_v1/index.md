---
title: WIC S1 Europe 60m Daily V1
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
    - 60m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1_EUROPE_UTM_60M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1_EUROPE_UTM_60M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S1_EUROPE_UTM_60M_DAILY_V1
---

## General description of the script

The **Water and Ice Cover by Sentinel-1 (WICS1)** product provides information about river and lake areas covered by snow-covered or snow-free ice. It is based on synthetic aperture radar data from the **Sentinel-1** constellation.

It is generated in near real-time at European scale, with a spatial resolution of **60 m x 60 m**.

**Data availability**: from 2016 to the present.

More information [here](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily).

Each product is referenced by the date and time of the Sentinel-1 acquisition it is based on (e.g. an acquisition at 2026-06-05 04:31 UTC is referenced by 2026-06-05 04:31 UTC).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily)

## Layers

### WIC

Script: `wic.js`

Water and ice cover classification from Sentinel-1 imagery within water bodies defined by the input water mask. Classes include open water (1), snow-covered or snow-free ice (100), radar limitations such as shadow, layover, or foreshortening (200), and no data (255).

### WIC-QA

Script: `wic-qa.js`

Quality layer providing basic assessment of the Water/Ice Cover layer.
