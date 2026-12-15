---
title: WDS Europe 60m Daily V2
evalscripts:
    - ssc.js
    - ssc_qa.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 60m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_WET-DRY-SNOW_EUROPE_UTM_60M_DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_WET-DRY-SNOW_EUROPE_UTM_60M_DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_WET-DRY-SNOW_EUROPE_UTM_60M_DAILY_V2
---

## General description of the script

The **Wet / Dry Snow (WDS)** product provides information on the snow state (wet or dry) by combining **Sentinel-1** radar-based wet snow maps within the snow cover extent derived from **Sentinel-2** optical data. Cloud detection in the Sentinel-2 imagery is performed using the [MAJA software](https://gitlab.orfeo-toolbox.org/maja/maja/).

It is generated in near real-time at European scale, with a spatial resolution of **60 m x 60 m** in areas where Sentinel-1 and Sentinel-2 observation tracks overlap.

**Data availability**: from 2016 to the present. No product is generated for a Sentinel-2 tile when cloud cover exceeds 90%.

More information [here](https://land.copernicus.eu/en/products/snow/high-resolution-wet-dry-snow).

Each product is referenced by the date and time of the Sentinel-1 acquisition it is based on (e.g. an acquisition at 2026-05-10 04:46 UTC is referenced by 2026-05-10 04:46 UTC).

[Official documentation](https://land.copernicus.eu/en/products/snow/high-resolution-wet-dry-snow)

## Layers

### SSC

Script: `ssc.js`

Snow State Classification (SSC) within the Sentinel-2 snow cover map derived from the CLMS FSC product - top-of canopy FSC layer (FSCTOC). It provides binary discrimination of wet (110) and dry (115) snow and identifies patchy snow or snow-free areas (120). The dataset has also the following classes: radar shadow, layover, foreshortening (200), shadow, and clouds and cloud shadow (205) from the aggregated FSCTOC layer, water (210), forest (220), urban areas (230), and no data (255).

### SSC-QA

Script: `ssc_qa.js`

Quality layer providing basic assessment of the wet snow state classification.
