---
title: NDVI LTS 1km 10-daily V3
evalscripts:
    - max_ndvi.js
    - mean_ndvi.js
    - median_ndvi.js
    - min_ndvi.js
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
      datasetId: COPERNICUS_CLMS_NDVI_1KM_STATS_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Indices
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_NDVI_1KM_STATS_V3
---

## General description of the script

Provides the Long-Term Statistics of the Normalized Difference Vegetation Index. Every 10-days, minimum, median, maximum and mean are available at global scale, at a spatial resolution of ~1km over the 21-years period 1999-2019.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/normalised-difference-vegetation-long-term-statistics-v3-0-1km)

## Layers

### MAX NDVI

Script: `max_ndvi.js`

Maximum value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.

### MEAN NDVI

Script: `mean_ndvi.js`

Mean value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.

### MEDIAN NDVI

Script: `median_ndvi.js`

Median value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.

### MIN NDVI

Script: `min_ndvi.js`

Minimum value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.
