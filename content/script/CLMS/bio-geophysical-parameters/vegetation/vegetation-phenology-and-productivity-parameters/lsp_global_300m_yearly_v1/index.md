---
title: LSP 300m Yearly V1
evalscripts:
    - TPROD_S2.js
    - LENGTH_S2.js
    - SOSV_S2.js
    - RSLOPE_S1.js
    - LENGTH_S1.js
    - LSLOPE_S2.js
    - AMPL_S2.js
    - SPROD_S1.js
    - LSLOPE_S1.js
    - EOSD_S2.js
    - MAXV_S2.js
    - MAXD_S2.js
    - MINV_S2.js
    - EOSV_S2.js
    - SOSD_S2.js
    - SOSD_S1.js
    - EOSD_S1.js
    - RSLOPE_S2.js
    - SOSV_S1.js
    - SPROD_S2.js
    - TPROD_S1.js
    - MAXD_S1.js
    - MINV_S1.js
    - EOSV_S1.js
    - MAXV_S1.js
    - AMPL_S1.js
default:
    - default
domains:
    - vegetation
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Phenology and Productivity Parameters
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LSP_300M_YEARLY_V1
---

## General description of the script

Land Surface Phenology (LSP) is the term for land surface vegetation phenology estimated from remotely sensed data. It involves the analysis of time series of vegetation indices, which provide quantitative measures of green biomass and photosynthetic activity. LSP is an invaluable indicator in ecosystem studies and climate research.

[Official documentation](https://land.copernicus.eu/en/products/vegetation?tab=vegetation_phenology_and_productivity_parameters)

## Layers

### TPROD-S2

Script: `TPROD_S2.js`

Season 2: the growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the season start and end. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### LENGTH-S2

Script: `LENGTH_S2.js`

Provides the number of days between the start and end dates of the vegetation growing season.

### SOSV-S2

Script: `SOSV_S2.js`

Provides the value of the Plant Phenology Index at the start of the vegetation growing season.

### RSLOPE-S1

Script: `RSLOPE_S1.js`

Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends.

### LENGTH-S1

Script: `LENGTH_S1.js`

Provides the number of days between the start and end dates of the vegetation growing season.

### LSLOPE-S2

Script: `LSLOPE_S2.js`

Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts.

### AMPL-S2

Script: `AMPL_S2.js`

Provides the difference between the maximum and minimum Plant Phenology Index values reached during the season.

### SPROD-S1

Script: `SPROD_S1.js`

Season 1: the growing season integral that is computed as the time-integrated Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### LSLOPE-S1

Script: `LSLOPE_S1.js`

Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts.

### EOSD-S2

Script: `EOSD_S2.js`

Season 2: provides the day of the year when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### MAXV-S2

Script: `MAXV_S2.js`

Provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season.

### MAXD-S2

Script: `MAXD_S2.js`

Season 2: provides the day of the year in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### MINV-S2

Script: `MINV_S2.js`

Season 2: provides the average Plant Phenology Index value of the minima on left and right sides of each season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### EOSV-S2

Script: `EOSV_S2.js`

Provides the value of the Plant Phenology Index at the end of the vegetation growing season.

### SOSD-S2

Script: `SOSD_S2.js`

Season 2: marks the day of the year when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### SOSD-S1

Script: `SOSD_S1.js`

Season 1: marks the day of the year when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### EOSD-S1

Script: `EOSD_S1.js`

Season 1: provides the day of the year when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### RSLOPE-S2

Script: `RSLOPE_S2.js`

Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends.

### SOSV-S1

Script: `SOSV_S1.js`

Provides the value of the Plant Phenology Index at the start of the vegetation growing season.

### SPROD-S2

Script: `SPROD_S2.js`

Season 2: the growing season integral that is computed as the time-integrated Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### TPROD-S1

Script: `TPROD_S1.js`

Season 1: the growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the season start and end. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### MAXD-S1

Script: `MAXD_S1.js`

Season 1: provides the day of the year in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### MINV-S1

Script: `MINV_S1.js`

Season 1: provides the average Plant Phenology Index value of the minima on left and right sides of each season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.

### EOSV-S1

Script: `EOSV_S1.js`

Provides the value of the Plant Phenology Index at the end of the vegetation growing season.

### MAXV-S1

Script: `MAXV_S1.js`

Provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season.

### AMPL-S1

Script: `AMPL_S1.js`

Provides the difference between the maximum and minimum Plant Phenology Index values reached during the season.
