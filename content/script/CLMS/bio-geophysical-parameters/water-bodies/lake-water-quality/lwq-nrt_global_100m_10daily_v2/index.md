---
title: LWQ NRT 100m 10-daily V2
evalscripts:
    - CHLA.js
    - FCBPROB.js
    - RW1375.js
    - RW1610.js
    - RW2190.js
    - RW443.js
    - RW490.js
    - RW560.js
    - RW665.js
    - RW705.js
    - RW740.js
    - RW783.js
    - RW842.js
    - RW865.js
    - RW945.js
    - TMEAN.js
    - TSI.js
    - TSMMEAN.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.84938
      lng: 17.73537
      datasetId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2
---

## General description of the script

Provides semi-continuous observations for a large number of medium and large-sized lakes, according to the Global Lakes and Wetlands Database (GLWD) or otherwise of specific environmental monitoring interest. 10-daily observations are available in near real time at 100 m spatial resolution from September 2024 to present.

Each product covers a 10-day period (days 1–10, 11–20 and 21 to the end of the month) and is referenced by the first day of that period (e.g. 2026-11-01 – 2026-11-10 is referenced by 2026-11-01).

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/lake-water-quality-v2-0-100m)

## Layers

### CHLAMEAN

Script: `CHLA.js`

Mean concentration of chlorophyll-a (in the observation period).

### FCBPROB

Script: `FCBPROB.js`

Probability of floating cyanobacteria (with a range of values from 0 to 1 indicating probability of cyanobacteria presence – the closer the value is to 1, the higher the probability).

### RW1375

Script: `RW1375.js`

Representative spectrum of fully normalised water-leaving reflectance at 1375nm.

### RW1610

Script: `RW1610.js`

Representative spectrum of fully normalised water-leaving reflectance at 1610nm.

### RW2190

Script: `RW2190.js`

Representative spectrum of fully normalised water-leaving reflectance at 2190nm.

### RW443

Script: `RW443.js`

Representative spectrum of fully normalised water-leaving reflectance at 443nm.

### RW490

Script: `RW490.js`

Representative spectrum of fully normalised water-leaving reflectance at 490nm.

### RW560

Script: `RW560.js`

Representative spectrum of fully normalised water-leaving reflectance at 560nm.

### RW665

Script: `RW665.js`

Representative spectrum of fully normalised water-leaving reflectance at 665nm.

### RW705

Script: `RW705.js`

Representative spectrum of fully normalised water-leaving reflectance at 705nm.

### RW740

Script: `RW740.js`

Representative spectrum of fully normalised water-leaving reflectance at 740nm.

### RW783

Script: `RW783.js`

Representative spectrum of fully normalised water-leaving reflectance at 783nm.

### RW842

Script: `RW842.js`

Representative spectrum of fully normalised water-leaving reflectance at 842nm.

### RW865

Script: `RW865.js`

Representative spectrum of fully normalised water-leaving reflectance at 865nm.

### RW945

Script: `RW945.js`

Representative spectrum of fully normalised water-leaving reflectance at 945nm.

### TMEAN

Script: `TMEAN.js`

Mean of turbidity in Nephelometric Turbidity Units (NTU) (in the observation period).

### TSI

Script: `TSI.js`

Trophic state index (TSI) obtained from chlorophyll-a observations, averaged over the observation period. The TSI has a value of 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, or 100 corresponding to the classes given in Carlson (1977), where 0-40 are oligotrophic, 40-60 mesotrophic, 60-80 eutrophic, and 80-100 hypereutrophic.

### TSMMEAN

Script: `TSMMEAN.js`

Mean of concentration of total suspended matter (in the observation period).
