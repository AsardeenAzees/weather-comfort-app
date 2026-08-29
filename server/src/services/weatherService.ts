import axios from "axios";
import {
  getCachedWeather,
  setCachedWeather,
} from "../cache/weatherCache";

interface WeatherData {
  id: number;
  name: string;
  weather: {
    description: string;
  }[];
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  clouds: {
    all: number;
  };
  visibility: number;
}

export async function getWeather(cityId: string): Promise<WeatherData> {
  const cachedData = getCachedWeather<WeatherData>(cityId);

  if (cachedData) {
    console.log(`Cache HIT: ${cityId}`);
    return cachedData;
  }

  console.log(`Cache MISS: ${cityId}`);

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error("OpenWeatherMap API key is not configured");
  }

  const response = await axios.get<WeatherData>(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        id: cityId,
        appid: apiKey,
        units: "metric",
      },
    }
  );

  setCachedWeather(cityId, response.data);

  return response.data;
}