import type { WeatherResponse } from "../types/weather";

const API_BASE_URL = "http://localhost:5000/api";

export async function fetchWeather(): Promise<WeatherResponse> {
  const response = await fetch(`${API_BASE_URL}/weather`);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data: WeatherResponse = await response.json();

  if (!data.success) {
    throw new Error("Weather API returned an error");
  }

  return data;
}