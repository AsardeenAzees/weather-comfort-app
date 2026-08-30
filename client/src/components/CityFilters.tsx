import { Search, SlidersHorizontal } from "lucide-react";

export type SortOption =
  | "rank"
  | "name-asc"
  | "temperature-desc"
  | "temperature-asc"
  | "comfort-desc"
  | "comfort-asc";

export interface CityFilterState {
  query: string;
  sortBy: SortOption;
  minScore: number;
  weather: string;
}

interface CityFiltersProps {
  filters: CityFilterState;
  weatherOptions: string[];
  resultCount: number;
  totalCount: number;
  onChange: (filters: CityFilterState) => void;
}

export function CityFilters({
  filters,
  weatherOptions,
  resultCount,
  totalCount,
  onChange,
}: CityFiltersProps) {
  const update = (partial: Partial<CityFilterState>) => {
    onChange({ ...filters, ...partial });
  };

  const hasActiveFilters =
    filters.query.trim() !== "" ||
    filters.sortBy !== "rank" ||
    filters.minScore > 0 ||
    filters.weather !== "all";

  return (
    <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Sort & filter
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() =>
              onChange({
                query: "",
                sortBy: "rank",
                minScore: 0,
                weather: "all",
              })
            }
            className="text-xs font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Reset
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative block">
          <span className="sr-only">Search cities</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            placeholder="Search city"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:bg-slate-900"
          />
        </label>

        <label className="block">
          <span className="sr-only">Sort cities</span>
          <select
            value={filters.sortBy}
            onChange={(event) =>
              update({ sortBy: event.target.value as SortOption })
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:bg-slate-900"
          >
            <option value="rank">Comfort rank</option>
            <option value="comfort-desc">Comfort: high to low</option>
            <option value="comfort-asc">Comfort: low to high</option>
            <option value="temperature-desc">Temperature: high to low</option>
            <option value="temperature-asc">Temperature: low to high</option>
            <option value="name-asc">City name: A to Z</option>
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Filter by weather</span>
          <select
            value={filters.weather}
            onChange={(event) => update({ weather: event.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:bg-slate-900"
          >
            <option value="all">All conditions</option>
            {weatherOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Min comfort
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {filters.minScore}
            </span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={filters.minScore}
            onChange={(event) =>
              update({ minScore: Number(event.target.value) })
            }
            className="w-full accent-slate-900 dark:accent-slate-200"
          />
        </label>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Showing {resultCount} of {totalCount} cities
      </p>
    </div>
  );
}
