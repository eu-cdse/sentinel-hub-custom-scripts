---
title: FSC Europe 20m Daily V2
evalscripts:
    - fsc_og.js
    - fsc_og-qa.js
    - fsc_toc.js
    - fsc_toc-qa.js
    - ndsi.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 20m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_FRACTIONAL-SNOW-COVER_EUROPE_UTM_20M_DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_FRACTIONAL-SNOW-COVER_EUROPE_UTM_20M_DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_FRACTIONAL-SNOW-COVER_EUROPE_UTM_20M_DAILY_V2
---

## General description of the script

The **Fractional Snow Cover (FSC)** product provides the fraction of the surface covered by snow at the top of canopy (FSC-TOC) and on ground (FSC-OG) per pixel as a percentage (0% - 100%). Cloud detection in the Sentinel-2 imagery is performed using the [MAJA software](https://gitlab.orfeo-toolbox.org/maja/maja/).

It is generated in near real-time at European scale based on optical satellite data from the **Sentinel-2** constellation, with a spatial resolution of **20 m x 20 m**.

**Data availability**: from 2016 to the present. No product is generated for a Sentinel-2 tile when cloud cover exceeds 90%.

More information [here](https://land.copernicus.eu/en/products/snow/fractional-snow-cover).

[Official documentation](https://land.copernicus.eu/en/products/snow/fractional-snow-cover)

## Layers

### FSC OG

Script: `fsc_og.js`

Fraction of the surface covered by snow (ranging from 0% to 100%). In the presence of tree cover, estimate of the fraction of snow under the canopy. The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).

### FSC OG-QA

Script: `fsc_og-qa.js`

Quality layer providing basic assessment of the on-ground snow fraction layer.

### FSC TOC

Script: `fsc_toc.js`

Fraction of the surface covered by snow as seen above the top of the canopy, i.e. visible from space (ranging from 0% to 100%). The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).

### FSC TOC-QA

Script: `fsc_toc-qa.js`

Quality layer providing basic assessment of the Top-of-canopy snow fraction layer.

### NDSI

Script: `ndsi.js`

Values of the spectral index Normalized Difference Snow Index for snow-covered-pixels (ranging from 0% to 100%). The index is derived from the input MAJA Sentinel-2 level 2A product. The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).
