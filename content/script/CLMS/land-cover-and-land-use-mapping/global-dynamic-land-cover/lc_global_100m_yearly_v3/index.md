---
title: Land Cover (raster 100 m), global, yearly – version 3
evalscripts:
    - Bare_Cover_Fraction.js
    - BuiltUp_Cover_Fraction.js
    - Crops_Cover_Fraction.js
    - Shrub_Cover_Fraction.js
    - Snow_Cover_Fraction.js
    - Tree_Cover_Fraction.js
    - Grass_Cover_Fraction.js
    - MossLichen_Cover_Fraction.js
    - PermanentWater_Cover_Fraction.js
    - SeasonalWater_Cover_fraction.js
    - Change_Confidence.js
    - Data_Density_Indicator.js
    - Discrete_Classification.js
    - Discrete_Classification_Probability.js
    - Forest_Type.js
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
      datasetId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - COPERNICUS_CLMS_LCC_100M_YEARLY_V3
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LCC_100M_YEARLY_V3
---

## General description of the script

Provides at global level spatial information on different types (classes) of physical coverage of the Earth's surface, e.g. forests, grasslands, croplands, lakes, wetlands.

[Official documentation](https://land.copernicus.eu/en/products/global-dynamic-land-cover)

## Layers

### Fractional Cover: Bare

Script: `Bare_Cover_Fraction.js`

Percentage of 100m pixel that is covered by bare ground

### Fractional Cover: Urban / Built-up

Script: `BuiltUp_Cover_Fraction.js`

Percentage of 100m pixel that is covered by urban or built-up areas

### Fractional Cover: Crops

Script: `Crops_Cover_Fraction.js`

Percentage of 100m pixel that is covered by crops

### Fractional Cover: Shrub

Script: `Shrub_Cover_Fraction.js`

Percentage of 100m pixel that is covered by shrubs

### Fractional Cover: Snow

Script: `Snow_Cover_Fraction.js`

Percentage of 100m pixel that is covered by snow

### Fractional Cover: Forest / Tree

Script: `Tree_Cover_Fraction.js`

Percentage of 100m pixel that is covered by forests or trees

### Fractional Cover: Grass

Script: `Grass_Cover_Fraction.js`

Percentage of 100m pixel that is covered by grass

### Fractional Cover: Moss / Lichen

Script: `MossLichen_Cover_Fraction.js`

Percentage of 100m pixel that is covered by moss or lichen

### Fractional Cover: Permanent Water

Script: `PermanentWater_Cover_Fraction.js`

Percentage of 100m pixel that is covered by permanent water

### Fractional Cover: Seasonal Water

Script: `SeasonalWater_Cover_fraction.js`

Percentage of 100m pixel that is covered by seasonal water

### Change Confidence Indicator

Script: `Change_Confidence.js`

Reliability of the change in the discrete class and hence implicitly also in the fractional covers

### Data Density Indicator

Script: `Data_Density_Indicator.js`

Availability of input PROBA-V UTM data at 100m and 300m resolutions

### Discrete classification

Script: `Discrete_Classification.js`

Main discrete land cover classification, according to UN-FAO LCCS

### Discrete classification probability

Script: `Discrete_Classification_Probability.js`

Probability (quality indicator) of the discrete classification

### Forest type

Script: `Forest_Type.js`

Type of forest for all pixels where forest cover fraction exceeds 1%
