import { useCallback, useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

import { ErrorState } from "./components/ErrorState";
import { Header } from "./components/Header";
import { LoadingState } from "./components/LoadingState";
import { LoginScreen } from "./components/auth/LoginScreen";
import { SummaryCard } from "./components/SummaryCard";
import { WeatherGrid } from "./components/WeatherGrid";

import { fetchWeather } from "./services/weatherApi";
import type { CityWeather } from "./types/weather";

function App() {
  const {
    isAuthenticated,
    isLoading: authLoading,
  } = useAuth0();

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
          : "Unable to load weather data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadWeather();
    }
  }, [isAuthenticated, loadWeather]);

  /*
   * 1. Auth0 is still checking the login state.
   */
  if (authLoading) {
    return <LoadingState />;
  }

  /*
   * 2. User is not authenticated.
   *    Do NOT show the weather dashboard.
   */
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  /*
   * 3. User is authenticated.
   *    Show the normal weather dashboard.
   */
  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        cityCount={cities.length}
        onRefresh={loadWeather}
        loading={loading}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={loadWeather}
          />
        ) : (
          <>
            <SummaryCard topCity={cities[0]} />

            <WeatherGrid cities={cities} />
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-slate-400 sm:px-6 lg:px-8">
          <p>
            Weather data by OpenWeatherMap · Comfort score calculated
            server-side
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;