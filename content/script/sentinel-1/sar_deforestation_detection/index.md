---
title: SAR for Deforestation Detection Script
evalscripts: ["script.js"]
domains: ["forest", "vegetation"]
types: ["classification"]
resolutions: ["10m"]
data-sources: ["Sentinel-1"]
default: ["custom"]
examples:
    - zoom: 10
      lat: -3.1254
      lng: 113.6286
      datasetId: S1_CDAS_IW_VVVH
      fromTime: "2019-11-08T00:00:00.000Z"
      toTime: "2019-11-08T23:59:59.999Z"
---

## General description of the script

The script uses the VV and VH bands of the Sentinel-1 and transforms the cartesian space of VV and VH to polar coordinates computing the length and angle of the resulting vector and also the area of the square defined by VV and VH. Then it uses the length of the vector as a classifier to discriminate between water, forest and soil.

The script paints in black the water and bare soil areas, and uses both the length and the angle to draw a scale for the forest (green) and soil (red), drawing a stronger green where more forest has been classified and a stronger red or black where more soil has been found.

## Details of the script

The script only uses the VV and VH bands of the Sentinel 1, so it will identify bare soil as water (black) and is intended to be used in forest area, returning strange results when used in populated areas.

## Author of the script

Antonio Carlón Paredes

## Description of representative images

The images show several zones of Borneo, in areas affected by palm oil deforestation.

![The script example 1](fig/image1.png)

![The script example 2](fig/image2.png)

![The script example 3](fig/image3.png)

## Changelog

- 2026-12-18: Declared `evaluatePixel` as a function declaration instead of a `const` function expression, as in the other scripts. Output unchanged.
