import { useMemo, useState } from "react";

import type { CityWeather } from "../types/weather";
import {
  CityFilters,
  type CityFilterState,
} from "./CityFilters";
import { WeatherCard } from "./WeatherCard";

interface WeatherGridProps {
  cities: CityWeather[];
}

const defaultFilters: CityFilterState = {
  query: "",
  sortBy: "rank",
  minScore: 0,
  weather: "all",
};

export function WeatherGrid({ cities }: WeatherGridProps) {
  const [filters, setFilters] = useState<CityFilterState>(defaultFilters);

  const weatherOptions = useMemo(() => {
    const unique = new Set(
      cities.map((city) => city.weather).filter(Boolean)
    );

    return [...unique].sort((a, b) => a.localeCompare(b));
  }, [cities]);

  const visibleCities = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    const filtered = cities.filter((city) => {
      const matchesQuery =
        query === "" || city.cityName.toLowerCase().includes(query);
      const matchesWeather =
        filters.weather === "all" || city.weather === filters.weather;
      const matchesScore = city.comfortScore >= filters.minScore;

      return matchesQuery && matchesWeather && matchesScore;
    });

    const sorted = [...filtered];

    switch (filters.sortBy) {
      case "name-asc":
        sorted.sort((a, b) => a.cityName.localeCompare(b.cityName));
        break;
      case "temperature-desc":
        sorted.sort((a, b) => b.temperature - a.temperature);
        break;
      case "temperature-asc":
        sorted.sort((a, b) => a.temperature - b.temperature);
        break;
      case "comfort-desc":
        sorted.sort((a, b) => b.comfortScore - a.comfortScore);
        break;
      case "comfort-asc":
        sorted.sort((a, b) => a.comfortScore - b.comfortScore);
        break;
      default:
        sorted.sort((a, b) => a.rank - b.rank);
    }

    return sorted;
  }, [cities, filters]);

  return (
    <section aria-labelledby="city-rankings">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Live rankings
          </p>

          <h2
            id="city-rankings"
            className="mt-1 text-xl font-bold tracking-tight text-slate-950 dark:text-white"
          >
            City conditions
          </h2>
        </div>

        <p className="hidden text-xs text-slate-400 sm:block">
          Ranked by comfort score
        </p>
      </div>

      <CityFilters
        filters={filters}
        weatherOptions={weatherOptions}
        resultCount={visibleCities.length}
        totalCount={cities.length}
        onChange={setFilters}
      />

      {visibleCities.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            No cities match the current filters
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try a different search, weather condition, or comfort range.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          {visibleCities.map((city) => (
            <WeatherCard key={city.cityId} city={city} />
          ))}
        </div>
      )}
    </section>
  );
}
