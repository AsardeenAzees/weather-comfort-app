import { Router } from "express";
import { getWeather } from "../services/weatherService";
import { calculateComfortIndex } from "../utils/comfortIndex";
import { getCityIds } from "../services/cityService";
import { getCacheStatus } from "../cache/weatherCache";

import { validateAccessToken } from "../middleware/authMiddleware";

const router = Router();

router.get("/cache", validateAccessToken, async (req, res) => {
  const cityIds = getCityIds();

  const status = cityIds.map((cityId) => ({
    cityId,
    status: getCacheStatus(cityId),
  }));

  res.json({
    success: true,
    cacheDuration: "5 minutes",
    data: status,
  });
});

router.get("/", validateAccessToken, async (req, res) => {
  try {

    const cityIds = getCityIds();

    const results = await Promise.all(
      cityIds.map(async (cityId) => {
        const weather = await getWeather(cityId);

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

    results.sort((a, b) => b.comfortScore - a.comfortScore);

    const rankedResults = results.map((city, index) => ({
      rank: index + 1,
      ...city,
    }));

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