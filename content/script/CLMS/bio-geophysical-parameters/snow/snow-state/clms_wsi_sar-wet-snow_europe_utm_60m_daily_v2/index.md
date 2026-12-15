---
title: SWS Europe (high mountains) 60m Daily V2
evalscripts:
    - wsm.js
    - wsm-qa.js
default:
    - default
domains:
    - snow and ice
data-sources:
    - CLMS
resolutions:
    - 60m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_WSI_SAR-WET-SNOW_EUROPE_UTM_60M_DAILY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_WSI_SAR-WET-SNOW_EUROPE_UTM_60M_DAILY_V2
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_WSI_SAR-WET-SNOW_EUROPE_UTM_60M_DAILY_V2
---

## General description of the script

The **SAR Wet Snow (SWS)** product provides the wet snow extent for high mountain areas, based on C-band Synthetic Aperture Radar satellite data from the **Sentinel-1** constellation.

It is generated in near real-time for selected high mountain areas at European scale with a spatial resolution of **60 m x 60 m**.

**Data availability**: from 2016 to the present.

More information [here](https://land.copernicus.eu/en/products/snow/high-resolution-sar-wet-snow).

Each product is referenced by the date and time of the Sentinel-1 acquisition it is based on (e.g. an acquisition at 2026-05-12 07:42 UTC is referenced by 2026-05-12 07:42 UTC).

[Official documentation](https://land.copernicus.eu/en/products/snow/high-resolution-sar-wet-snow)

## Layers

### WSM

Script: `wsm.js`

Wet Snow classification performed in high Mountains areas as described in the documentation. The possible values are wet snow (110), and Dry snow or snow-free or patchy snow (125). The dataset is also masked with the following classes: radar Shadow, layover, or foreshortening (200), water (210), forest (220), urban areas (230), non-mountain areas (240) and no data (255).

### WSM-QA

Script: `wsm-qa.js`

Quality layer providing basic assessment of the wet snow classification layer.
