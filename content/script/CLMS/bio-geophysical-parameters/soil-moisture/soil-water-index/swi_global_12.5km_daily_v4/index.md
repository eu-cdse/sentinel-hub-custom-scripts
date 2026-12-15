---
title: SWI 2007-present (raster 12.5 km), global, daily – version 4
evalscripts:
    - ssf.js
    - swi001.js
    - swi005.js
    - swi010.js
    - swi015.js
    - swi020.js
    - swi040.js
    - swi060.js
    - swi100.js
default:
    - default
domains:
    - water
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 12.5km
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4
---

## General description of the script

Provides daily updates on the moisture conditions in different soil layers. The data are available over the globe at the spatial resolution of 0.1° and with the temporal extent from January 2007 to present.

Each daily product covers the 24 hours from 12:00 UTC of the previous day to 12:00 UTC of the reference day (e.g. 2026-11-13 12:00 UTC – 2026-11-14 12:00 UTC is referenced by 2026-11-14 12:00 UTC).

[Official documentation](https://land.copernicus.eu/en/products/soil-moisture/daily-soil-water-index-global-12-5km-v4)

## Layers

### SWI-SSF

Script: `ssf.js`

Surface State Flag

### SWI-SWI001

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
