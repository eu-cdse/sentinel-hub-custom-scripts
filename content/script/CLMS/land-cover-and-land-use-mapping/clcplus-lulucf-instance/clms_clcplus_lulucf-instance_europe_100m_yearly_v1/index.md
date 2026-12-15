---
title: CLCplus LULUCF Instance Europe 100m Yearly V1
evalscripts:
    - lulucf_instance.js
default:
    - default
domains:
    - land cover
data-sources:
    - CLMS
resolutions:
    - 100m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_CLCPLUS_LULUCF-INSTANCE_EUROPE_100M_YEARLY_V1
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_CLCPLUS_LULUCF-INSTANCE_EUROPE_100M_YEARLY_V1
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_CLCPLUS_LULUCF-INSTANCE_EUROPE_100M_YEARLY_V1
---

## General description of the script

This metadata refers to the CORINE Land Cover Plus Land Use, Land-Use Change and Forestry Instance (CLCplus LULUCF Instance), an annually updated, pan-European, spatially consistent and seamless geospatial proxy for land use reporting under the LULUCF regulation. The product is delivered as a single raster layer with a spatial resolution of 100 m, derived from multiple pan-European Copernicus Land Monitoring Service (CLMS) high resolution input datasets. The LULUCF Instance is available for the reference years 2018, 2021, 2022 and 2023, with production moving to an annual update cycle starting from the 2021 product. Each raster cell represents a dominant LULUCF land-use class, assigned according to thematic and spatial rulesets implemented during the extraction process. While each pixel corresponds primarily to one of the six main LULUCF land use categories - forest land, grassland, cropland, settlements, wetlands, and other lands - the dataset further differentiates these categories into sub classes, resulting in a total of 27 classes. This classification structure supports greenhouse gas reporting and other applications within the LULUCF sector by providing a harmonised and policy relevant representation of land use across Europe. It is crucial to understand that this product is fundamentally different from other CLMS products, as it is not based directly on satellite image classification or visual interpretation. Instead, it is produced through the combination and integration of existing CLMS data layers. Consequently, the dataset does not introduce fundamentally new information; rather, its novelty lies in the expert driven integration of multiple sources to produce a LULUCF oriented land use representation. More information here.

[Official documentation](https://land.copernicus.eu/en/products/clcplus-lulucf-instance)

## Layers

### LULUCF Instance

Script: `lulucf_instance.js`

Provides an annually updated, pan-European spatially consistent and seamless geospatial proxy for the 6 main land use categories (and some sub-categories) as reported for the LULUCF regulation (Land Use, Land Use Change and Forestry) by the countries. Each pixel is corresponding to the 6 main LULUCF land use categories but including sub-categories the product has 27 classes. The dataset is available as a 100 m raster.
