import { Trophy } from "lucide-react";
import type { CityWeather } from "../types/weather";

interface SummaryCardProps {
  topCity?: CityWeather;
}

function getScoreLabel(score: number) {
  if (score >= 80) return "Excellent comfort";
  if (score >= 65) return "Good comfort";
  if (score >= 50) return "Moderate comfort";
  return "Low comfort";
}

export function SummaryCard({ topCity }: SummaryCardProps) {
  if (!topCity) return null;

  return (
    <section className="mb-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="grid lg:grid-cols-[1fr_auto]">
        <div className="p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            <Trophy className="h-4 w-4" />
            Best conditions today
          </div>

          <div className="mt-5 flex items-end justify-between gap-5">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                {topCity.cityName}
              </h2>

              <p className="mt-1 capitalize text-sm text-slate-500">
                {topCity.weather}
              </p>
            </div>

            <div className="text-right">
              <p className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                {topCity.comfortScore}
                <span className="ml-1 text-sm font-medium text-slate-400">
                  /100
                </span>
              </p>

              <p className="text-xs font-medium text-slate-500">
                {getScoreLabel(topCity.comfortScore)}
              </p>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-slate-900 transition-all duration-700 dark:bg-sky-400"
              style={{ width: `${topCity.comfortScore}%` }}
            />
          </div>
        </div>

        <div className="hidden min-w-44 items-center justify-center bg-slate-50 px-8 dark:bg-slate-800 lg:flex">
          <div className="text-center">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Rank
            </p>

            <p className="mt-1 text-5xl font-black tracking-tight text-slate-950 dark:text-white">
              #1
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}