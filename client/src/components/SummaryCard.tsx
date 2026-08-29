import type { CityWeather } from "../types/weather";

interface SummaryCardProps {
  topCity?: CityWeather;
}

export function SummaryCard({ topCity }: SummaryCardProps) {
  if (!topCity) {
    return null;
  }

  return (
    <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-slate-500">
            TOP RANKED
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Most Comfortable
          </h2>
        </div>

        <div className="sm:text-right">
          <p className="text-sm text-slate-500">{topCity.cityName}</p>

          <p className="text-3xl font-bold text-slate-900">
            {topCity.comfortScore}
            <span className="text-base font-medium text-slate-400">
              /100
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}