---
title: Evapotranspiration 2025-present (raster 300 m), global, 10-daily – version 1
evalscripts:
    - ET-ENSEMBLE.js
    - E-ENSEMBLE.js
    - T-ENSEMBLE.js
    - STD.js
    - NOBS.js
    - GFD.js
    - FLAG.js
    - ET-ETLOOK.js
    - E-ETLOOK.js
    - T-ETLOOK.js
    - ET-TSEBPT.js
    - E-TSEBPT.js
    - T-TSEBPT.js
default:
    - default
domains:
    - vegetation
    - water
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1
---

## General description of the script

The Evapotranspiration product group provides global actual evapotranspiration (ETA) estimates at 300 m spatial resolution with a frequency of 10-daily for ET, E and T and at a daily frequency for H and LE, combining outputs from two modelling frameworks and an Ensemble model.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-01).

[Official documentation](https://land.copernicus.eu/en/products/evapotranspiration/evapotranspiration-2025-present-raster-300m-global-10-daily-version-1)

## Layers

### ET-ENSEMBLE

Script: `ET-ENSEMBLE.js`

Actual evapotranspiration calculated by the Ensemble model. Unit: mm/day

### E-ENSEMBLE

Script: `E-ENSEMBLE.js`

Soil evaporation calculated by the Ensemble model. Unit: mm/day

### T-ENSEMBLE

Script: `T-ENSEMBLE.js`

Canopy transpiration calculated by the Ensemble model. Unit: mm/day

### ET-STD

Script: `STD.js`

Per pixel standard deviation between TSEB-PT and ETLook model ET. Unit: mm/day

### E-STD

Script: `STD.js`

Per pixel standard deviation between TSEB-PT and ETLook model E. Unit: mm/day

### T-STD

Script: `STD.js`

Per pixel standard deviation between TSEB-PT and ETLook model T. Unit: mm/day

### NOBS

Script: `NOBS.js`

Per pixel number of cloud free observations in a given dekad.

### GFD

Script: `GFD.js`

Per pixel average gap-filling distance (in days) for cloudy pixels in a given dekad. Unit in days

### FLAG

Script: `FLAG.js`

Per pixel annotation flag indicating quality or other limitations

### ET-ETLOOK

Script: `ET-ETLOOK.js`

Actual evapotranspiration calculated by the ETLook model. Unit: mm/day

### E-ETLOOK

Script: `E-ETLOOK.js`

Soil evaporation calculated by the ETLook model. Unit: mm/day

### T-ETLOOK

Script: `T-ETLOOK.js`

Canopy transpiration calculated by the ETLook model. Unit: mm/day

### ET-TSEBPT

Script: `ET-TSEBPT.js`

Actual evapotranspiration calculated by the TSEB-PT model. Unit: mm/day

### E-TSEBPT

Script: `E-TSEBPT.js`

Soil evaporation calculated by the TSEB-PT model. Unit: mm/day

### T-TSEBPT

Script: `T-TSEBPT.js`

Canopy transpiration calculated by the TSEB-PT model. Unit: mm/day
