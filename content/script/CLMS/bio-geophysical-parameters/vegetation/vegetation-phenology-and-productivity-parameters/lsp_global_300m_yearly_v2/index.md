---
title: LSP 300m Yearly V2
evalscripts:
    - total_productivity_season_1.js
    - total_productivity_season_2.js
    - seasonal_productivity_season_1.js
    - seasonal_productivity_season_2.js
    - start_of_season_date_season_1.js
    - start_of_season_date_season_2.js
    - end_of_season_date_season_1.js
    - end_of_season_date_season_2.js
    - season_maximum_date_season_1.js
    - season_maximum_date_season_2.js
    - start_of_season_value_season_1.js
    - start_of_season_value_season_2.js
    - end_of_season_value_season_1.js
    - end_of_season_value_season_2.js
    - season_minimum_value_season_1.js
    - season_minimum_value_season_2.js
    - season_maximum_value_season_1.js
    - season_maximum_value_season_2.js
    - season_amplitude_season_1.js
    - season_amplitude_season_2.js
    - season_length_season_1.js
    - season_length_season_2.js
    - slope_of_the_green-up_period_season_1.js
    - slope_of_the_green-up_period_season_2.js
    - slope_of_the_green-down_period_season_1.js
    - slope_of_the_green-down_period_season_2.js
    - quality_flag_season_1.js
    - quality_flag_season_2.js
default:
    - default
domains:
    - vegetation
    - agriculture
data-sources:
    - CLMS
resolutions:
    - 300m
examples:
    - zoom: 10
      lat: 46.04357
      lng: 14.53182
      datasetId: COPERNICUS_CLMS_LSP_GLOBAL_300M_YEARLY_V2
      additionalQueryParams:
          - - themeId
            - DEFAULT-THEME
          - - clmsSelectedPath
            - Vegetation Phenology and Productivity Parameters
          - - clmsSelectedCollection
            - COPERNICUS_CLMS_LSP_GLOBAL_300M_YEARLY_V2
---

## General description of the script

Describes the seasonal growth patterns of vegetated land surface. Provides 13 phenology metrics for up to two growing seasons per year. Annual estimates are available globally at a spatial resolution of about 300 m, from 2014 to the present. More information here.

[Official documentation](https://land.copernicus.eu/en/products/vegetation/land-surface-phenology-2014-present-raster-300m-global-yearly-version-2)

## Layers

### Total Productivity - Season 1

Script: `total_productivity_season_1.js`

Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the first growing season. Expressed in [m².day/m²].

### Total Productivity - Season 2

Script: `total_productivity_season_2.js`

Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the second growing season. Expressed in [m².day/m²].

### Seasonal Productivity - Season 1

Script: `seasonal_productivity_season_1.js`

Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the first growing season minus their base level value. Expressed in [m².day/m²].

### Seasonal Productivity - Season 2

Script: `seasonal_productivity_season_2.js`

Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the second growing season minus their base level value. Expressed in [m².day/m²].

### Start of Season Date - Season 1

Script: `start_of_season_date_season_1.js`

Day of the year when the first vegetation growing season starts in the time profile of the Plant Phenology Index. A negative value of the SOSD indicates that the peak of growing season is in the current year and the start of the season is located in the previous year.

### Start of Season Date - Season 2

Script: `start_of_season_date_season_2.js`

Day of the year when the second vegetation growing season starts in the time profile of the Plant Phenology Index. A negative value of the SOSD indicates that the peak of growing season is in the current year and the start of the season is located in the previous year.

### End of Season Date - Season 1

Script: `end_of_season_date_season_1.js`

Day of the year when the first vegetation growing season ends in the time profile of the Plant Phenology Index. A value of the EOSD larger than 365 indicates that the peak of growing season is in the current year and the end of the season is located in the next year.

### End of Season Date - Season 2

Script: `end_of_season_date_season_2.js`

Day of the year when the second vegetation growing season ends in the time profile of the Plant Phenology Index. A value of the EOSD larger than 365 indicates that the peak of growing season is in the current year and the end of the season is located in the next year.

### Season Maximum Date - Season 1

Script: `season_maximum_date_season_1.js`

Day of the year in the first vegetation growing season when the Plant Phenology Index reaches its maximum value.

### Season Maximum Date - Season 2

Script: `season_maximum_date_season_2.js`

Day of the year in the second vegetation growing season when the Plant Phenology Index reaches its maximum value.

### Start of Season Value - Season 1

Script: `start_of_season_value_season_1.js`

Value of the Plant Phenology Index at the start of the first vegetation growing season. Expressed in [m² / m²].

### Start of Season Value - Season 2

Script: `start_of_season_value_season_2.js`

Value of the Plant Phenology Index at the start of the second vegetation growing season. Expressed in [m² / m²].

### End of Season Value - Season 1

Script: `end_of_season_value_season_1.js`

Value of the Plant Phenology Index at the end of the first vegetation growing season. Expressed in [m² / m²].

### End of Season Value - Season 2

Script: `end_of_season_value_season_2.js`

Value of the Plant Phenology Index at the end of the second vegetation growing season. Expressed in [m² / m²].

### Season Minimum Value - Season 1

Script: `season_minimum_value_season_1.js`

The average of the Plant Phenology Index value of the minima on left and right sides of the first season. Expressed in [m² / m²].

### Season Minimum Value - Season 2

Script: `season_minimum_value_season_2.js`

The average of the Plant Phenology Index value of the minima on left and right sides of the second season. Expressed in [m² / m²].

### Season Maximum Value - Season 1

Script: `season_maximum_value_season_1.js`

Maximum value that the Plant Phenology Index reaches during the first vegetation growing season i.e. value of the Plant Phenology Index at the maximum season date of the first growing season. Expressed in [m² / m²].

### Season Maximum Value - Season 2

Script: `season_maximum_value_season_2.js`

Maximum value that the Plant Phenology Index reaches during the second vegetation growing season i.e. value of the Plant Phenology Index at the maximum season date of the second growing season. Expressed in [m² / m²].

### Season Amplitude - Season 1

Script: `season_amplitude_season_1.js`

Difference between the Season Maximum value and the Season Minimum Value for the first growing season. Expressed in [m² / m²].

### Season Amplitude - Season 2

Script: `season_amplitude_season_2.js`

Difference between the Season Maximum value and the Season Minimum Value for the second growing season. Expressed in [m² / m²].

### Season Length - Season 1

Script: `season_length_season_1.js`

Number of days between the start and the end of the first growing season.

### Season Length - Season 2

Script: `season_length_season_2.js`

Number of days between the start and the end of the second growing season.

### Slope of the green-up period - Season 1

Script: `slope_of_the_green-up_period_season_1.js`

Value of the increasing rate of Plant Phenology Index during the first season vegetation green-up . Expressed in [m² / m² /day]

### Slope of the green-up period - Season 2

Script: `slope_of_the_green-up_period_season_2.js`

Value of the increasing rate of Plant Phenology Index during the second season vegetation green-up . Expressed in [m² / m² /day].

### Slope of the green-down period - Season 1

Script: `slope_of_the_green-down_period_season_1.js`

Absolute value of the decreasing rate of Plant Phenology Index during the first season vegetation green-down. Expressed in [m² / m² /day].

### Slope of the green-down period - Season 2

Script: `slope_of_the_green-down_period_season_2.js`

Absolute value of the decreasing rate of Plant Phenology Index during the second season vegetation green-down. Expressed in [m² / m² /day].

### Quality Flag - Season 1

Script: `quality_flag_season_1.js`

Indicate the quality of the start, peak and end of the first growing season, as well as the overall quality of the three phases, in a form of a certainty level.

### Quality Flag - Season 2

Script: `quality_flag_season_2.js`

Indicate the quality of the start, peak and end of the second growing season, as well as the overall quality of the three phases, in a form of a certainty level.
