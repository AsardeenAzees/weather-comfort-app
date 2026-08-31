import { Router } from "express";
import { getForecast, getWeather } from "../services/weatherService";
import { calculateComfortIndex } from "../utils/comfortIndex";
import { getCityIds } from "../services/cityService";

import { validateAccessToken } from "../middleware/authMiddleware";

const router = Router();

// Get forecast data for a selected city
router.get("/:cityId/forecast", validateAccessToken, async (req, res) => {
  try {
    // City ID comes from the URL
    const cityId = String(req.params.cityId);
    const cityIds = getCityIds();

    if (!cityIds.includes(cityId)) {
      res.status(404).json({
        success: false,
        message: "City not found",
      });
      return;
    }

    // Get forecast data using the selected city
    const forecast = await getForecast(cityId);

    res.json({
      success: true,
      data: {
        cityId: forecast.city.id,
        cityName: forecast.city.name,

        // Date and time come from the weather API
        points: forecast.list.map((point) => ({
          time: point.dt_txt,
          timestamp: point.dt,
          temperature: point.main.temp,
        })),
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch forecast data",
    });
  }
});

// Get current weather and comfort ranking for all cities
router.get("/", validateAccessToken, async (req, res) => {
  try {
    // Get the cities configured in the system
    const cityIds = getCityIds();

    const results = await Promise.all(
      cityIds.map(async (cityId) => {
        // Get current weather for the city
        const weather = await getWeather(cityId);

        // Calculate the comfort score from the weather values
        const comfortScore = calculateComfortIndex({
          temperature: weather.main.temp,
          humidity: weather.main.humidity,
          windSpeed: weather.wind.speed,
          cloudiness: weather.clouds.all,
        });

        return {
          cityId: weather.id,
          cityName: weather.name,
          weather: weather.weather[0]?.description ?? "Unknown",
          temperature: weather.main.temp,
          humidity: weather.main.humidity,
          windSpeed: weather.wind.speed,
          cloudiness: weather.clouds.all,
          comfortScore,
        };
      })
    );

    // Highest comfort score comes first
    results.sort((a, b) => b.comfortScore - a.comfortScore);

    // Add ranking after sorting
    const rankedResults = results.map((city, index) => ({
      rank: index + 1,
      ...city,
    }));

    // Send the final results to the client
    res.json({
      success: true,
      data: rankedResults,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch weather data",
    });
  }
});

export default router;