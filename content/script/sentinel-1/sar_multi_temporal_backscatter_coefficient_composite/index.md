---
title: Sentinel-1 Multi-temporal Backscatter Coefficient Composite
evalscripts: ["script.js"]
domains:
    ["disasters", "water", "snow and ice", "agriculture", "forest", "flood"]
types: ["composite"]
resolutions: ["10m"]
data-sources: ["Sentinel-1"]
default: ["custom"]
---

## Description

For the interpretation of results, you can use The Synthetic Aperture Radar (SAR) Handbook: Comprehensive Methodologies for Forest Monitoring and Biomass Estimation, 2019: table 3.1 page 66.  
The script visualizes Earth surface in False Color from Sentinel-1 data. It helps in maritime monitoring (such as ice monitoring, ship monitoring), land monitoring (agriculture, deforestation), and emergency management (flood monitoring, volcano monitoring).

## Examples

![Multi-temporal S1 composite of Etna](examples/etna_multitemporal_S1_composite.png)

## Contributors

[Annamaria Luongo](https://twitter.com/annamaria_84)

## Changelog

- 2026-12-18: Removed the dead link to the SAR Handbook (servirglobal.net, 404). Removed a trailing colon from a heading.
