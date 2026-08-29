import type { CityWeather } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

interface WeatherGridProps {
  cities: CityWeather[];
}

export function WeatherGrid({ cities }: WeatherGridProps) {
  return (
    <section
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="City weather rankings"
    >
      {cities.map((city) => (
        <WeatherCard key={city.cityId} city={city} />
      ))}
    </section>
  );
}