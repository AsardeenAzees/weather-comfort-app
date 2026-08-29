import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "./components/ErrorState";
import { Header } from "./components/Header";
import { LoadingState } from "./components/LoadingState";
import { SummaryCard } from "./components/SummaryCard";
import { WeatherGrid } from "./components/WeatherGrid";

import { fetchWeather } from "./services/weatherApi";
import type { CityWeather } from "./types/weather";

function App() {
  const [cities, setCities] = useState<CityWeather[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetchWeather();

      setCities(response.data);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading weather data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header cityCount={cities.length} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadWeather} />
        ) : (
          <>
            <SummaryCard topCity={cities[0]} />

            <WeatherGrid cities={cities} />
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 text-center text-xs text-slate-400 sm:px-6 lg:px-8">
          <p>Weather data provided by OpenWeatherMap.</p>
          <p>Comfort Index calculated by the backend.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;