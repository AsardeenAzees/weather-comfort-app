import type { CityWeather } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

interface WeatherGridProps {
  cities: CityWeather[];
}

export function WeatherGrid({ cities }: WeatherGridProps) {
  return (
    <section aria-labelledby="city-rankings">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Live rankings
          </p>

          <h2
            id="city-rankings"
            className="mt-1 text-xl font-bold tracking-tight text-slate-950"
          >
            City conditions
          </h2>
        </div>

        <p className="hidden text-xs text-slate-400 sm:block">
          Ranked by comfort score
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
        {cities.map((city) => (
          <WeatherCard key={city.cityId} city={city} />
        ))}
      </div>
    </section>
  );
}