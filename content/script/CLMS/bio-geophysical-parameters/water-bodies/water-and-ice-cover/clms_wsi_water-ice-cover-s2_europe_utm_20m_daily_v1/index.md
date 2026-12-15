---
title: WIC S2 Europe 20m Daily V1
evalscripts:
    - wic.js
    - wic-qa.js
    - prb.js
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
      datasetId: COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S2_EUROPE_UTM_20M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S2_EUROPE_UTM_20M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_WATER-ICE-COVER-S2_EUROPE_UTM_20M_DAILY_V1
---

## General description of the script

The **Water and Ice Cover by Sentinel-2 (WICS2)** product provides the water and ice extent over land. A water mask is used to differentiate between snow on ice-covered water areas and snow on land. Cloud detection in the Sentinel-2 imagery is performed using the [MAJA software](https://gitlab.orfeo-toolbox.org/maja/maja/).

It is generated in near real-time at European scale based on optical satellite data from the Sentinel-2 constellation, with a spatial resolution of **20 m x 20 m**.

**Data availability**: from 2016 to the present. No product is generated for a Sentinel-2 tile when cloud cover exceeds 90%.

More information [here](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/water-and-ice-cover-raster-20-m-60-m-europe-daily)

## Layers

### WIC

Script: `wic.js`

Extent of open-water and ice across the continent derived from Sentinel-2 optical imagery. A water mask is applied to distinguish snow on ice-covered water bodies from snow on land. The primary classes are open water (1), snow-covered or snow-free ice (100), and other features (254), which include land, vegetation, salt seas, and other surface types. The dataset has also the following classes for areas where water/ice classification cannot be determined from Sentinel-2 optical imagery: cloud or cloud shadow (205), and no data (255).

### WIC-QA

Script: `wic-qa.js`

Quality layer providing basic assessment of the Water/Ice Cover layer.

### PRB

Script: `prb.js`

Confidence level of the Random Forest classifier for the class assigned in the WIC layer (0-100%).
