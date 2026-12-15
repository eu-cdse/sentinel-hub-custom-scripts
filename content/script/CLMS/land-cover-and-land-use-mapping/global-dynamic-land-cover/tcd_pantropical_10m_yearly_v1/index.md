---
title: Tree Cover Density at 10m - Annual V1
evalscripts:
    - tcd10.js
default:
    - default
domains:
    - land cover
data-sources:
    - CLMS
resolutions:
    - 10m
examples:
    - zoom: 10
      lat: 19.35456
      lng: -99.13651
      datasetId: 8bd33a42-dce4-4554-9a1f-1bb248b4183d
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - 8bd33a42-dce4-4554-9a1f-1bb248b4183d
          - - clmsSelectedCollection
            - 8bd33a42-dce4-4554-9a1f-1bb248b4183d
---

## General description of the script

Provides pantropical tree cover density as projective tree cover in percent per pixel at 10 m resolution for the 2020 base year. The product belongs to the Copernicus Global Land Cover and Tropical Forest Mapping and Monitoring Service (LCFM) and builds upon initiatives like the REDDCopernicus, EO4SD Forest Monitoring and pan-European Vegetated Land Cover Characteristics. It advances tropical forest monitoring capabilities, ensuring alignment with international sustainability initiatives and providing critical information for analysis and monitoring of deforestation and forest degradation.

[Official documentation](https://land.copernicus.eu/en/products/global-dynamic-land-cover/tree-cover-density-2020-raster-10-m-pantropical-annual)

## Layers

### TCD-10

Script: `tcd10.js`

Tree Cover Density Map at 10m - Annual V1
