---
title: ICD Europe 20m Yearly V1
evalscripts:
    - icd.js
    - icd-qa.js
    - nobs1.js
    - nobs2.js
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
      datasetId: COPERNICUS_CLMS_WSI_ICE-COVER-DURATION_EUROPE_UTM_20M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_ICE-COVER-DURATION_EUROPE_UTM_20M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_ICE-COVER-DURATION_EUROPE_UTM_20M_YEARLY_V1
---

## General description of the script

The **Ice Cover Duration (ICD)** product describes how long inland waters are covered by ice. For each pixel and for a given hydrological year, it provides the number of days with ice cover. The hydrological year starts on 1 September. It is based on ice cover maps derived from **Sentinel-2** optical data (Water/Ice Cover WIC S2) and **Sentinel-1** C-band Synthetic Aperture Radar data (Water/Ice Cover WIC S1).

The product is generated at the European scale with a spatial resolution of **20 m x 20 m**.

**Data availability**: from 2016 to the present. The data can be downloaded in multiple projections and pixel spacings.

More information [here](https://land.copernicus.eu/en/products/water-bodies/high-resolution-ice-cover-duration).

Each product covers one hydrological year (1 September – 31 August) and is referenced by its first day (e.g. the 2025/2026 product, 2025-09-01 – 2026-08-31, is referenced by 2025-09-01).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/high-resolution-ice-cover-duration)

## Layers

### ICD

Script: `icd.js`

Number of days of ice cover on water during the hydrological year.

### ICD-QA

Script: `icd-qa.js`

Quality layer providing a basic assessment of the ice cover duration layer.

### NOBS1

Script: `nobs1.js`

Number of days with Sentinel-1 based observations used in the interpolation of the ice cover time series within the hydrological year.

### NOBS2

Script: `nobs2.js`

Number of days with Sentinel-2 based observations used in the interpolation of the ice cover time series within the hydrological year.
