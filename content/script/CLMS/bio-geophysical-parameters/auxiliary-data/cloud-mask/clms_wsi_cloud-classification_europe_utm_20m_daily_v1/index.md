---
title: Sentinel-2 CC Europe 20m Daily V1
evalscripts:
    - cc.js
    - cc-qa.js
default:
    - default
domains:
    - atmosphere
data-sources:
    - CLMS
resolutions:
    - 20m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_CLOUD-CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_CLOUD-CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_CLOUD-CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1
---

## General description of the script

The Cloud Classification (CC) product provides information on the extent of clouds and cloud shadows derived from optical satellite data acquired by the **Sentinel-2** constellation. Cloud detection is performed at a **120m** spatial resolution using the [MAJA software](https://gitlab.orfeo-toolbox.org/maja/maja/).

It is generated in near real-time at European scale, with a pixel spacing of 20 m x 20 m. It used to produce the CLMS High-Resolution Water, Snow and Ice datasets (HR-WSI), which rely on Sentinel-2 imagery.

**Data availability**: from 2016 to the present. No product is generated for a Sentinel-2 tile when cloud cover exceeds 90%.

More information in the products documentation [here](https://land.copernicus.eu/en/products/snow/fractional-snow-cover).

[Official documentation](https://land.copernicus.eu/en/products/snow/fractional-snow-cover)

## Layers

### CC

Script: `cc.js`

Classification of the Sentinel-2 image using the MAJA cloud screening and atmospheric correction software, developed by CNES and CESBIO with contributions from DLR. Cloud detection is performed at a spatial resolution of 120 m.

### CC-QA

Script: `cc-qa.js`

Quality layer providing basic assessment of the cloud and cloud shadow classification layer.
