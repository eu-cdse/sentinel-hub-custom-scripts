---
title: VPP SOSD Europe 10m yearly V1
evalscripts:
    - season_1_sosd.js
    - season_2_sosd.js
default:
    - default
domains:
    - vegetation
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VPP_VPP-SOSD_EUROPE_UTM_10M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VPP_VPP-SOSD_EUROPE_UTM_10M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VPP_VPP-SOSD_EUROPE_UTM_10M_YEARLY_V1
---

## General description of the script

The Start-of-Season Date (SOSD), one of the Vegetation Phenology and Productivity (VPP) parameters, is a product of the pan-European High Resolution Vegetation Phenology and Productivity (HR-VPP) component of the Copernicus Land Monitoring Service (CLMS).

The Start-of-Season Date (SOSD) marks the date when the vegetation growing season starts in the time profile of the Plant Phenology Index (PPI). The start-of-season occurs, by definition, when the PPI value reaches 25% of the season amplitude during the green-up period.

The Plant Phenology Index (PPI) is a physically based vegetation index, developed for improving the monitoring of the vegetation growth cycle. The PPI index values, with 5-day satellite revisit cycle, are first used in a function fitting to derive the PPI Seasonal Trajectories, which is a filtered time series with regular 10-day time step. From these Seasonal Trajectories, a suite of 13 Vegetation Phenology and Productivity (VPP) parameters are then computed and provided, for up to two seasons each year. The Start-of-Season Date is one of the 13 parameters.

A complementary quality indicator (QFLAG) provides a confidence level, that is described in table 4 of the same manual.

The SOSD dataset is made available as raster files with 10 x 10m resolution, in UTM/WGS84 projection corresponding to the Sentinel-2 tiling grid, for those tiles that cover the EEA38 countries and the United Kingdom and for two seasons in each year from 2017 onwards. It is updated in the first quarter of each year.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/high-resolution-start-of-season-date)

## Layers

### Season 1 SOSD

Script: `season_1_sosd.js`

Marks the date when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.

### Season 2 SOSD

Script: `season_2_sosd.js`

Marks the date when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.
