interface HeaderProps {
  cityCount: number;
}

export function Header({ cityCount }: HeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-slate-400">
            WEATHER ANALYTICS
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Comfort Index
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
            Compare real-time weather conditions and discover the most
            comfortable cities.
          </p>
        </div>

        <div className="hidden rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-center sm:block">
          <p className="text-2xl font-bold">{cityCount}</p>
          <p className="text-xs text-slate-400">Cities</p>
        </div>
      </div>
    </header>
  );
}