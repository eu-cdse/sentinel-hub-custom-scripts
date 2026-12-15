---
title: SWI 2015-2025 (raster 1 km), Europe, daily – version 1
evalscripts:
    - swi001.js
    - swi005.js
    - swi010.js
    - swi015.js
    - swi020.js
    - swi040.js
    - swi060.js
    - swi100.js
    - ssf.js
default:
    - default
domains:
    - water
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 1km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SWI_1KM_DAILY
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SWI_1KM_DAILY
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SWI_1KM_DAILY
---

## General description of the script

Quantifies the moisture condition at various depths in the soil. Daily observations are available for the continental Europe in the spatial resolution of 1 km and with the temporal extent from 2015 January 1st to 2025 July 12th.

Each daily product covers the 24 hours from 12:00 UTC of the previous day to 12:00 UTC of the reference day (e.g. 2025-07-11 12:00 UTC – 2025-07-12 12:00 UTC is referenced by 2025-07-12 12:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/soil-moisture/daily-soil-water-index-europe-v1-0-1km)

## Layers

### SWI-SWI002

Script: `swi001.js`

Soil Water Index at different time lengths

### SWI-SWI005

Script: `swi005.js`

Soil Water Index at different time lengths

### SWI-SWI010

Script: `swi010.js`

Soil Water Index at different time lengths

### SWI-SWI015

Script: `swi015.js`

Soil Water Index at different time lengths

### SWI-SWI020

Script: `swi020.js`

Soil Water Index at different time lengths

### SWI-SWI040

Script: `swi040.js`

Soil Water Index at different time lengths

### SWI-SWI060

Script: `swi060.js`

Soil Water Index at different time lengths

### SWI-SWI100

Script: `swi100.js`

Soil Water Index at different time lengths

### SWI-SSF

Script: `ssf.js`

Surface State Flag
