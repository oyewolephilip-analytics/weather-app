# API Documentation

## 1. Open-Meteo

The application uses Open-Meteo to retrieve weather information.

Website:
https://open-meteo.com/

## 2. Geocoding API

Endpoint:

https://geocoding-api.open-meteo.com/v1/search

Purpose:

Searches for a location and returns geographic information.

Parameters used:

- name: Location name
- count: Maximum number of results
- language: Response language
- format: Response format

The application filters search results to locations in Nigeria.

The geocoding response provides:

- Location name
- Latitude
- Longitude
- Country code
- Administrative region

## 3. Weather Forecast API

Endpoint:

https://api.open-meteo.com/v1/forecast

Purpose:

Retrieves current weather and forecast information.

Parameters used:

- latitude
- longitude
- current
- hourly
- daily
- timezone
- forecast_days

## 4. Current Weather Fields

The application requests:

- temperature_2m
- relative_humidity_2m
- apparent_temperature
- is_day
- precipitation
- rain
- weather_code
- wind_speed_10m

## 5. Forecast Fields

The application requests:

- weather_code
- temperature_2m_max
- temperature_2m_min
- precipitation_probability_max

## 6. Weather Codes

Open-Meteo uses WMO weather codes.

The application converts weather codes into:

- Weather descriptions
- Bootstrap weather icons

## 7. Error Handling

The application checks the HTTP response.

If the response is unsuccessful, an error is displayed to the user.

## 8. Attribution

Weather data is provided by Open-Meteo.

https://open-meteo.com/
