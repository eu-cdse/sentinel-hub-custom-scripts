---
title: WCD Europe 10m Yearly V1
evalscripts:
    - wcd.js
    - wcd-qa.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_WATER-COVER-DURATION_EUROPE_UTM_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_WATER-COVER-DURATION_EUROPE_UTM_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_WATER-COVER-DURATION_EUROPE_UTM_10M_YEARLY_V1
---

## General description of the script

The **Water Cover Duration (WCD)** product estimates the number of days land is covered by water. For each pixel and for a given hydrological year, it indicates how frequently water is present. The hydrological year starts on 1 September. It is based on water masks derived from **Sentinel-1** radar and **Sentinel-2** optical data, combined with Water/Ice Cover data from Sentinel-2 (WIC S2).

The product is generated at the European scale with a spatial resolution of **10 m x 10 m**.

**Data availability**: from 2016 to the present. The data can be downloaded in multiple projections and pixel spacings.

More information [here](https://land.copernicus.eu/en/products/water-bodies/high-resolution-water-cover-duration).

Each product covers one hydrological year (1 September – 31 August) and is referenced by its first day (e.g. the 2025/2026 product, 2025-09-01 – 2026-08-31, is referenced by 2025-09-01).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/high-resolution-water-cover-duration)

## Layers

### WCD

Script: `wcd.js`

Water presence frequency in a hydrological year expressed in number of days (between 0 and 366). The dataset can also have the following values: cloud or cloud shadow (65485), sea water (65533), or no data (65535)

### WCD-QA

Script: `wcd-qa.js`

Quality layer providing a basic assessment of the water cover duration layer.
