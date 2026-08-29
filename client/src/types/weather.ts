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