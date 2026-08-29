import type { CityWeather } from "../types/weather";

interface WeatherCardProps {
  city: CityWeather;
}

export function WeatherCard({ city }: WeatherCardProps) {
  const isTopRank = city.rank === 1;

  return (
    <article
      className={`group rounded-2xl border bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6 ${
        isTopRank
          ? "border-slate-900 ring-1 ring-slate-900"
          : "border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-500">
          #{city.rank}
        </span>

        {isTopRank && (
          <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">
            BEST
          </span>
        )}
      </div>

      <div className="mt-5">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {city.cityName}
        </h3>

        <p className="mt-1 capitalize text-sm text-slate-500">
          {city.weather}
        </p>
      </div>

      <div className="mt-5">
        <span className="text-5xl font-bold tracking-tight text-slate-900">
          {Math.round(city.temperature)}°
        </span>

        <span className="ml-1 text-lg text-slate-500">C</span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">
            Comfort Score
          </span>

          <span className="text-lg font-bold text-slate-900">
            {city.comfortScore}
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-slate-900 transition-all duration-500"
            style={{ width: `${city.comfortScore}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
        <Metric label="Humidity" value={`${city.humidity}%`} />

        <Metric
          label="Wind"
          value={`${city.windSpeed.toFixed(1)} m/s`}
        />

        <Metric label="Clouds" value={`${city.cloudiness}%`} />
      </div>
    </article>
  );
}

interface MetricProps {
  label: string;
  value: string;
}

function Metric({ label, value }: MetricProps) {
  return (
    <div>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="mt-1 text-xs font-semibold text-slate-700">
        {value}
      </p>
    </div>
  );
}