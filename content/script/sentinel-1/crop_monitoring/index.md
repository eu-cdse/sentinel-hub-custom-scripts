---
title: Agricultural Crop Monitoring from Space Script
evalscripts: ["script.js"]
domains: ["agriculture", "vegetation"]
types: ["composite"]
resolutions: ["10m"]
data-sources: ["Sentinel-1"]
default: ["custom"]
examples:
    - zoom: 13
      lat: 44.68397
      lng: 12.16993
      datasetId: S1_CDAS_IW_VVVH
      fromTime: "2018-04-20T00:00:00.000Z"
      toTime: "2018-08-22T23:59:59.999Z"
---

## General description of the script

In agriculture, remote sensing images provide information of damaged crop, crop extent, crop productivity. These images can be also used to distinguish crops from other land classes, evaluate the effects of rainfall, irrigation systems, droughts, floods, fertilizer, pesticide. The provided information would be useful to farmers, governments, and agricultural insurance companies.

In order to provide the state of agricultural fields, we need to multi-temporal remote sensing images. The script is based on the time series of Sentinel-1 radar data. Using multi-temporal information from radar images makes it possible to improve the outputs of optical images. In the script, a time series of nine Sentinel-1 IW GRD images with VV and VH polarizations in a selected timeline is used as an input.

## Details of the script

The images were acquired during the period from 2018/04/20 to 2018/08/22, in the region of Ferrara, Italy. The image of 2018/04/20 was used as the master image.

The output of the script gives a good view of where crops are growing well, or where crops are not growing, and identifies the surrounding water bodies and urban areas. The different colours in the crop fields display the growth stage variations between the crops. The results of the script are consistent with the Normalized Difference Vegetation Index (NDVI).

See more details about the script in [the supplementary material](supplementary_material.pdf).

## Author of the script

Maryam Salehi

## Description of representative images

The images below are composed as:

                R = 1.5×VV_slave, G = 8×(VH_slave − VH_master), B = 0.5×VV_slave

1. Ferrara, Italy on April 24th, 2018

![The script example 1](fig/2018-04-24.jpg)

2. Ferrara, Italy on May 18th, 2018

![The script example 2](fig/2018-05-18.jpg)

3. Ferrara, Italy on June 17th, 2018

![The script example 3](fig/2018-06-17.jpg)

4. Ferrara, Italy on July 17th, 2018

![The script example 4](fig/2018-07-17.jpg)

5. Ferrara, Italy on August 22nd, 2018

![The script example 5](fig/2018-08-22.jpg)

## Changelog

- 2026-12-18: Set the example time range to 2018-04-20 → 2018-08-22, the dates of figure 5, because the script compares the oldest and newest scenes in the range. Fixed two image captions (May 18th, July 17th) and alt texts.
