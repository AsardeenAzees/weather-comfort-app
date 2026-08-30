import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { TrendingUp } from "lucide-react";

import { fetchCityForecast } from "../services/weatherApi";
import type { TemperaturePoint } from "../types/weather";

interface TemperatureTrendProps {
  cityId: number;
  cityName: string;
}

export function TemperatureTrend({ cityId, cityName }: TemperatureTrendProps) {
  const { getAccessTokenSilently } = useAuth0();
  const [points, setPoints] = useState<TemperaturePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadForecast() {
      try {
        const response = await fetchCityForecast(cityId, getAccessTokenSilently);

        if (!cancelled) {
          setPoints(response.data.points);
          setError("");
        }
      } catch (err) {
        console.error(err);

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load temperature trend."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadForecast();

    return () => {
      cancelled = true;
    };
  }, [cityId, getAccessTokenSilently, reloadKey]);

  return (
    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          <TrendingUp className="h-3 w-3" />
          5-day temperature
        </div>

        {!loading && points.length > 0 && (
          <p className="text-[10px] text-slate-400">
            {Math.round(Math.min(...points.map((point) => point.temperature)))}
            ° –{" "}
            {Math.round(Math.max(...points.map((point) => point.temperature)))}°
          </p>
        )}
      </div>

      {loading ? (
        <div className="h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
      ) : error ? (
        <div className="rounded-xl bg-red-50 px-3 py-3 text-center dark:bg-red-950/40">
          <p className="text-xs text-red-700 dark:text-red-300">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError("");
              setReloadKey((key) => key + 1);
            }}
            className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100"
          >
            Retry
          </button>
        </div>
      ) : points.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          No forecast data available.
        </p>
      ) : (
        <TrendChart points={points} cityName={cityName} />
      )}
    </div>
  );
}

function TrendChart({
  points,
  cityName,
}: {
  points: TemperaturePoint[];
  cityName: string;
}) {
  const width = 320;
  const height = 96;
  const paddingX = 8;
  const paddingY = 12;
  const temps = points.map((point) => point.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;

  const coordinates = points.map((point, index) => {
    const x =
      paddingX +
      (index / Math.max(points.length - 1, 1)) * (width - paddingX * 2);
    const y =
      paddingY + (1 - (point.temperature - min) / range) * (height - paddingY * 2);

    return { x, y };
  });

  const polyline = coordinates.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `${paddingX},${height - 4} ${polyline} ${width - paddingX},${height - 4}`;

  const firstLabel = formatChartLabel(points[0].time);
  const lastLabel = formatChartLabel(points[points.length - 1].time);

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-24 w-full text-slate-900 dark:text-sky-300"
        role="img"
        aria-label={`Temperature trend for ${cityName}`}
      >
        <polygon points={area} className="fill-slate-900/10 dark:fill-sky-300/15" />
        <polyline
          points={polyline}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      <div className="mt-1 flex justify-between text-[10px] text-slate-400">
        <span>{firstLabel}</span>
        <span>{lastLabel}</span>
      </div>
    </div>
  );
}

function formatChartLabel(time: string) {
  const date = new Date(time.replace(" ", "T") + "Z");

  if (Number.isNaN(date.getTime())) {
    return time;
  }

  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
  });
}
