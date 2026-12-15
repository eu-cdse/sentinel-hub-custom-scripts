---
title: Land Cover Map at 10m - Annual V1
evalscripts:
    - map10.js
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
      lat: 46.04357
      lng: 14.53182
      datasetId: 828f6b20-8ffd-48f8-a1da-fefd271456db
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - 828f6b20-8ffd-48f8-a1da-fefd271456db
          - - clmsSelectedCollection
            - 828f6b20-8ffd-48f8-a1da-fefd271456db
---

## General description of the script

Provides at global level information on different types (classes) of physical coverage of the Earth's surface, e.g. tree cover, grasslands, croplands, permanent water bodies, wetlands at 10 m spatial resolution for the 2020 base year. This dataset builds upon initiatives like the 100 m Copernicus Global Land Cover layers (2015-2019) and offers enhanced spatial detail that facilitates more effective monitoring of global land cover changes, including deforestation, urbanization, and other environmental transformations.

[Official documentation](https://land.copernicus.eu/en/products/global-dynamic-land-cover/land-cover-2020-raster-10-m-global-annual)

## Layers

### LCM-10

Script: `map10.js`

Land Cover Map at 10m - Annual V1
