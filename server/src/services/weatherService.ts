import axios from "axios";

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

  return response.data;
}