---
title: SP S1+S2 Europe (high mountains) 60m Yearly V1
evalscripts:
    - scd.js
    - sco.js
    - scm.js
    - ncso.js
    - nwso.js
    - scd-qa.js
    - sco-qa.js
    - scm-qa.js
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
      datasetId: COPERNICUS_CLMS_WSI_SNOW-PHENOLOGY-S1-S2_EUROPE_UTM_60M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_SNOW-PHENOLOGY-S1-S2_EUROPE_UTM_60M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_SNOW-PHENOLOGY-S1-S2_EUROPE_UTM_60M_YEARLY_V1
---

## General description of the script

The Sentinel-1 & Sentinel-2 **Snow Phenology (SP S1+S2)** product characterizes the timing and duration of the snow season. For each pixel and for a given hydrological year, it provides the number of days with snow cover, as well as the first and last day of the longest continuous snow period. The hydrological year starts on 1 September.

The product is generated at the European scale with a spatial resolution of **60 m x 60 m**, consistent with the input snow cover maps derived from optical satellite data acquired by the Sentinel-2 constellation and from C-band Synthetic Aperture Radar satellite data acquired by the Sentinel-1 constellation (Gap-filled Fractional Snow Cover - GFSC).

**Data availability**: from 2016 to the present. The data can be downloaded in multiple projections and pixel spacings.

More information [here](https://land.copernicus.eu/en/products/snow/high-resolution-snow-phenology).

Each product covers one hydrological year (1 September – 31 August) and is referenced by its first day (e.g. the 2025/2026 product, 2025-09-01 – 2026-08-31, is referenced by 2025-09-01).

[Official documentation](https://land.copernicus.eu/en/products/snow/high-resolution-snow-phenology)

## Layers

### SCD

Script: `scd.js`

Number of days of snow cover over the hydrological year

### SCO

Script: `sco.js`

Snow cover onset date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCO is not given when the snow cover duration SCD is less than 60 days.

### SCM

Script: `scm.js`

Snow cover melt out date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCM is not given when the snow cover duration SCD is less than 60 days.

### NCSO

Script: `ncso.js`

Number of days with clear sky observations used in the interpolation of the snow cover time series within the hydrological year.

### NWSO

Script: `nwso.js`

Number of days with Sentinel-1-based wet snow observations used in the interpolation of the snow cover time series within the hydrological year (used where Sentinel-2-based observations have gaps).

### SCD-QA

Script: `scd-qa.js`

Quality layer providing a basic assessment of the snow cover duration layer.

### SCO-QA

Script: `sco-qa.js`

Number of days between the estimated snow onset date and the closest snow observation date.

### SCM-QA

Script: `scm-qa.js`

Number of days between the estimated snow melt out date and the closest snow observation date.
