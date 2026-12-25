# Skyline Weather Dashboard

Skyline shows local weather, the next 24 hours and a seven-day outlook. Built for the Pinnacle Labs web development internship using HTML, CSS and vanilla JavaScript.

## Try it

Open `index.html` with an internet connection. No package installation, API key or build step is required. For geolocation, use HTTPS or localhost and grant location access when prompted.

- Start with Kolkata, type a city name and choose a result, or use the location button.
- Switch between Celsius and Fahrenheit. Wind speeds switch between km/h and mph.
- Use the arrows above the chart to explore upcoming hours. The first point shows current conditions.
- Check daily lows and highs, humidity, wind, UV index, maximum precipitation probability and sunrise and sunset times.

## How it works

The [Open-Meteo geocoder](https://open-meteo.com/en/docs/geocoding-api) finds coordinates using GeoNames data. The [forecast API](https://open-meteo.com/en/docs) returns model-based current conditions and forecasts in the selected city's time zone. The dashboard requests an update every 15 minutes while visible. A failed refresh keeps the last successful results on screen and offers a retry.

Search queries and requested coordinates go directly to Open-Meteo. The app has no database and stores no location history. The illustrated landscape is decorative.

## Deployment

Create a Render Static Site from the main branch, use `echo ready` as the build command and `.` as the publish directory. No environment variables are needed.

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), displayed with rounding and optional unit conversions. Location data by [GeoNames](https://www.geonames.org/). Manrope is bundled under the SIL Open Font License in OFL.txt.
