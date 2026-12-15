---
title: GRAMD 10m Yearly (2017-present) 4 Events
evalscripts:
    - grassland_mowing_dates_1st_event.js
    - grassland_mowing_dates_2nd_event.js
    - grassland_mowing_dates_3rd_event.js
    - grassland_mowing_dates_4th_event.js
default:
    - default
domains:
    - agriculture
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-DATES_EUROPE_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-DATES_EUROPE_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VLCC_GRASSLAND-MOWING-DATES_EUROPE_10M_YEARLY_V1
---

## General description of the script

The High Resolution Layer Grassland Mowing Dates (GRAMD) raster product provides at pan-European level in the spatial resolution of 10 m a basic land cover classification, flagging and mapping the start date (DOY) (GRAMD) within the detected Herbaceous cover layer (temporal and permanent grassland)) with a Minimum Mapping Unit (MMU) of 0.25 ha. The GRAMD product will flag and map the dates (Day of Year) of each mowing event on temporary or permanent grassland per year, resulting in a product split in four different rasters per year.

This dataset is provided annually starting with 2017 in 10 meter rasters (fully conformant with the EEA reference grid) in 100 x 100 km tiles covering the EEA38 countries.

High Resolution Layer Grasslands product is part of the European Union’s Copernicus Land Monitoring Service.

This dataset includes data from the French Overseas Territories (DOMs)

[Official documentation](https://land.copernicus.eu/en/products/high-resolution-layer-grasslands)

## Layers

### Grassland Mowing Dates 1st event

Script: `grassland_mowing_dates_1st_event.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Grassland Mowing Dates 2nd event

Script: `grassland_mowing_dates_2nd_event.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Grassland Mowing Dates 3rd event

Script: `grassland_mowing_dates_3rd_event.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.

### Grassland Mowing Dates 4th event

Script: `grassland_mowing_dates_4th_event.js`

Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.
