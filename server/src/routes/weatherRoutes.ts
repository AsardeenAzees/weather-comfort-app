import { Router } from "express";
import { getWeather } from "../services/weatherService";
import { calculateComfortIndex } from "../utils/comfortIndex";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const cityIds = [
      "1248991",
      "1850147",
      "2644210",
      "2988507",
      "2147714",
      "4930956",
      "1796236",
      "3143244",
    ];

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