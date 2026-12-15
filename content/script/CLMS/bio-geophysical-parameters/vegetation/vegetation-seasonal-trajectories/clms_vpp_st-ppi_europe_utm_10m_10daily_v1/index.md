---
title: ST-PPI Europe UTM 10m 10daily
evalscripts:
    - ppi_seasonal_trajectories.js
    - seasonal_trajectories_qflag.js
default:
    - default
domains:
    - vegetation
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_VPP_ST-PPI_EUROPE_UTM_10M_10DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_VPP_ST-PPI_EUROPE_UTM_10M_10DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_VPP_ST-PPI_EUROPE_UTM_10M_10DAILY_V1
---

## General description of the script

This metadata refers to the Plant Phenology Index (PPI) Seasonal Trajectories, is one of the products of the pan-European High Resolution Vegetation Phenology and Productivity (HR-VPP) component of the Copernicus Land Monitoring Service (CLMS).

The Plant Phenology Index (PPI) is a physically based vegetation index for improved monitoring of plant phenology, that is developed from a simplified solution to the radiative transfer equation by Jin and Eklundh (2014) and that has a linear relationship with green leaf area index. The PPI Seasonal Trajectories (ST) product is derived from a TIMESAT-based function fitting of the time series of the PPI vegetation index and thus provides a filtered time series of Plant Phenology Index (PPI), with regular 10-day time step.

The PPI dataset is made available as raster files with 10 x 10m resolution, in UTM/WGS84 projection corresponding to the Sentinel-2 tiling grid, for those tiles that cover the EEA38 countries and the United Kingdom and for the period from 2017 until today. It is updated in the first quarter of each year.

Each file has an associated quality indicator (QFLAG) that provides a confidence level.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/high-resolution-plant-phenology-index-seasonal-trajectories)

## Layers

### PPI Seasonal Trajectories

Script: `ppi_seasonal_trajectories.js`

Provides a filtered time series of Plant Phenology Index, with regular 10-day time step. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.

### Seasonal Trajectories QFLAG

Script: `seasonal_trajectories_qflag.js`

Indicates the quality of the Plant Phenology Index seasonal trajectory computation, in the form of a confidence level. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.
