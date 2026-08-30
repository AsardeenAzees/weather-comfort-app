import {
  Cloud,
  CloudRain,
  Droplets,
  Gauge,
  Sun,
  Wind,
} from "lucide-react";

import type { CityWeather } from "../types/weather";
import { TemperatureTrend } from "./TemperatureTrend";

interface WeatherCardProps {
  city: CityWeather;
}

function getWeatherIcon(description: string) {
  const value = description.toLowerCase();

  if (value.includes("rain") || value.includes("drizzle")) {
    return <CloudRain className="h-7 w-7" />;
  }

  if (value.includes("cloud")) {
    return <Cloud className="h-7 w-7" />;
  }

  return <Sun className="h-7 w-7" />;
}

function getScoreLabel(score: number) {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Good";
  if (score >= 50) return "Moderate";
  return "Low";
}

export function WeatherCard({ city }: WeatherCardProps) {
  const isTopRank = city.rank === 1;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900 ${
        isTopRank
          ? "border-slate-900 shadow-md dark:border-sky-400"
          : "border-slate-200 shadow-sm dark:border-slate-800"
      }`}
    >
      {isTopRank && (
        <div className="absolute left-0 top-0 h-1 w-full bg-slate-900 dark:bg-sky-400" />
      )}

      <div className="p-5 sm:p-6">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-wide text-slate-400">
            #{city.rank}
          </span>

          {isTopRank ? (
            <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-sky-400 dark:text-slate-950">
              Best
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-400">
              {getScoreLabel(city.comfortScore)}
            </span>
          )}
        </div>

        {/* City */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
              {city.cityName}
            </h3>

            <p className="mt-1 truncate text-sm capitalize text-slate-500">
              {city.weather}
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
            {getWeatherIcon(city.weather)}
          </div>
        </div>

        {/* Temperature + score */}
        <div className="mt-7 flex items-end justify-between">
          <div>
            <span className="text-5xl font-bold tracking-[-0.04em] text-slate-950 dark:text-white">
              {Math.round(city.temperature)}°
            </span>

            <span className="ml-1 text-sm font-medium text-slate-400">
              C
            </span>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Comfort
            </p>

            <p className="mt-0.5 text-2xl font-bold text-slate-950 dark:text-white">
              {city.comfortScore}
              <span className="text-xs font-medium text-slate-400">
                /100
              </span>
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-slate-900 transition-all duration-700 dark:bg-sky-400"
              style={{ width: `${city.comfortScore}%` }}
            />
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          <Metric
            icon={<Droplets />}
            label="Humidity"
            value={`${city.humidity}%`}
          />

          <Metric
            icon={<Wind />}
            label="Wind"
            value={`${city.windSpeed.toFixed(1)} m/s`}
          />

          <Metric
            icon={<Gauge />}
            label="Clouds"
            value={`${city.cloudiness}%`}
          />
        </div>

        <TemperatureTrend cityId={city.cityId} cityName={city.cityName} />
      </div>
    </article>
  );
}

interface MetricProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function Metric({ icon, label, value }: MetricProps) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5 text-slate-400">
        <span className="[&>svg]:h-3 [&>svg]:w-3">
          {icon}
        </span>

        <span className="truncate text-[10px] font-medium uppercase tracking-wide">
          {label}
        </span>
      </div>

      <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {value}
      </p>
    </div>
  );
}