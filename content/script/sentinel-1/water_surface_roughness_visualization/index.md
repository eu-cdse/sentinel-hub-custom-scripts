---
title: Water Surface Roughness Visualization
evalscripts: ["script.js"]
domains: ["water"]
types: ["index"]
resolutions: ["10m"]
data-sources: ["Sentinel-1"]
default: ["custom"]
examples:
    - zoom: 11
      lat: -1.1912
      lng: 116.8719
      datasetId: S1_CDAS_IW_VVVH
      fromTime: "2018-04-01T00:00:00.000Z"
      toTime: "2018-04-01T23:59:59.999Z"
---

## Description

The script visualizes the Water Surface Roughness from Sentinel-1 data. It helps in maritime monitoring (ship monitoring, oil pollution monitoring, sea currents, ...).

## Contributors

- [Annamaria Luongo](https://twitter.com/annamaria_84)

## Examples

### Oil Spill Balikpapan Indonesia, 1/4/2018

- [EO Browser](<https://apps.sentinel-hub.com/eo-browser/?lat=-1.2304&lng=116.8942&zoom=11&time=2018-04-01&preset=CUSTOM&datasource=Sentinel-1%20AWS%20(S1-AWS-IW-VVVH)&layers=VV,VH,HH&evalscript=Ly8gc2NyaXB0IFdhdGVyIHN1cmZhY2Ugcm91Z2huZXNzCnZhbCA9IE1hdGgubG9nKDAuMDUvKDAuMDE4K1ZWKjEuNSkpOwpyZXR1cm4gW3ZhbF07>)

![Oil Spill Balikpapan Indonesia, 1/4/2018](fig/oil1.png)

### Oil Spill Grande America, 19/3/2019

- [EO Browser](<https://apps.sentinel-hub.com/eo-browser/?lat=45.6409&lng=-5.0050&zoom=10&time=2019-03-19&preset=CUSTOM&datasource=Sentinel-1%20AWS%20(S1-AWS-IW-VVVH)&layers=VV,VH,HH&evalscript=Ly8gc2NyaXB0IFdhdGVyIHN1cmZhY2Ugcm91Z2huZXNzCnZhbCA9IE1hdGgubG9nKDAuMDUvKDAuMDE4K1ZWKjEuNSkpOwpyZXR1cm4gW3ZhbF07>)

![Oil Spill Grande America, 19/3/2019](fig/oil2.png)

### Adriatic Sea Currents

- [EO Browser](<https://apps.sentinel-hub.com/eo-browser/?lat=44.823&lng=13.646&zoom=9&time=2018-07-07&preset=CUSTOM&datasource=Sentinel-1%20AWS%20(S1-AWS-IW-VVVH)&layers=VV,VH,HH&evalscript=Ly8gc2NyaXB0IFdhdGVyIHN1cmZhY2Ugcm91Z2huZXNzCnZhbCA9IE1hdGgubG9nKDAuMDUvKDAuMDE4K1ZWKjEuNSkpOwpyZXR1cm4gW3ZhbF07>)

![Adriatic Sea Currents ](fig/currents.png)

## Changelog

- 2026-12-18: Removed trailing colons from headings.
