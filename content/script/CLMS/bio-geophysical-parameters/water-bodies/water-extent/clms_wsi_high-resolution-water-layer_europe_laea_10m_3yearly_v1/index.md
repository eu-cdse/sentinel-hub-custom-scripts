---
title: HRWL Europe 10m 3-yearly V1
evalscripts:
    - wl.js
    - wpi.js
    - wcl.js
default:
    - default
domains:
    - water
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_HIGH-RESOLUTION-WATER-LAYER_EUROPE_LAEA_10M_3YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_HIGH-RESOLUTION-WATER-LAYER_EUROPE_LAEA_10M_3YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_HIGH-RESOLUTION-WATER-LAYER_EUROPE_LAEA_10M_3YEARLY_V1
---

## General description of the script

The **High Resolution Water Layer (HRWL)** product provides classified maps showing permanent water, temporary water, dry areas, and sea water. It is a multi-annual product, typically covering a **7-year period**, and is updated every 3 years. It is based on the annual Water Cover Duration (WCD) production, which combines water masks from **Sentinel-1** radar and **Sentinel-2** optical imagery with Water/Ice Cover data from Sentinel-2 (WIC S2).

The product is generated at the European scale with a spatial resolution of **10 m × 10 m**.

**Data availability**: HRWL is available for the reference years 2021 and 2024, covering the periods 01/09/2016–31/12/2021 and 01/01/2018–31/12/2024, respectively. The dataset can be downloaded in multiple projections and pixel spacings.

More information [here](https://land.copernicus.eu/en/products/water-bodies/high-resolution-water-layer).

Products are referenced by the start of the period they cover: the 2021 product (2016-09-01 – 2021-12-31) by 2016-09-01 and the 2024 product (2018-01-01 – 2024-12-31) by 2018-01-01.

[Official documentation](https://land.copernicus.eu/en/products/water-bodies/high-resolution-water-layer)

## Layers

### WL

Script: `wl.js`

Classified layer, differentiating the classes of permanent water (1), temporary water (2), and dry areas (0). The dataset can also have the following values: cloud or cloud shadow (205), sea water (253), or no data (255)

### WPI

Script: `wpi.js`

Occurrence of water areas throughout the entire observation period (between 0 and 100).

### WCL

Script: `wcl.js`

Quality layer providing an assessment of the water layer (WL) quality (between 0 and 100).
