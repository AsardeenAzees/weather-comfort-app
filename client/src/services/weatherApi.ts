import type { WeatherResponse } from "../types/weather";

const API_BASE_URL = "http://localhost:5000/api";

export async function fetchWeather(
  getAccessTokenSilently: () => Promise<string>
): Promise<WeatherResponse> {
  const token = await getAccessTokenSilently();

  const response = await fetch(`${API_BASE_URL}/weather`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        "Your session has expired. Please log in again."
      );
    }

    throw new Error("Failed to fetch weather data");
  }

  const data: WeatherResponse = await response.json();

  if (!data.success) {
    throw new Error("Weather API returned an error");
  }

  return data;
}