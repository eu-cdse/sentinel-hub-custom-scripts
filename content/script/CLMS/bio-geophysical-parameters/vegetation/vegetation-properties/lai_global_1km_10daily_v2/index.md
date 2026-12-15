---
title: LAI 1999-2020 (raster 1 km), global, 10-daily – version 2
evalscripts:
    - lai.js
default:
    - default
domains:
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LAI_1KM_10DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LAI_1KM_10DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LAI_1KM_10DAILY
---

## General description of the script

Defined as half the total area of green elements of the canopy per unit horizontal ground area. Every 10-days estimates are available in near real time at global scale in the spatial resolution of about 300 m from January 2014 to June 2020 based upon PROBA-V data with version 1.0 and from July 2020 onwards based upon Sentinel-3/OLCI data with version 1.1. More information here.*

*Please note that the temporal resolution varies between RT versions: RT none is available from 2014-01-10 to 2020-08-31, RT0-RT2 from 2016-09-10 to present, and RT6 from 2020-07-10 to present.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the last day of that period (e.g. 2020-06-21 – 2020-06-30 is referenced by 2020-06-30).

[Official documentation](https://land.copernicus.eu/en/products/vegetation/leaf-area-index-v2-0-1km)

## Layers

### LAI

Script: `lai.js`

Leaf Area Index
