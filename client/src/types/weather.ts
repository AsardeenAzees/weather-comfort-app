export interface CityWeather {
  rank: number;
  cityId: number;
  cityName: string;
  weather: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  cloudiness: number;
  comfortScore: number;
}

export interface WeatherResponse {
  success: boolean;
  data: CityWeather[];
}

export interface TemperaturePoint {
  time: string;
  timestamp: number;
  temperature: number;
}

export interface CityForecast {
  cityId: number;
  cityName: string;
  points: TemperaturePoint[];
}

export interface ForecastResponse {
  success: boolean;
  data: CityForecast;
}