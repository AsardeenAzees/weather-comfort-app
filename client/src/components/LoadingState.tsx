export function LoadingState() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex justify-between">
            <div className="h-3 w-8 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-3 w-14 rounded bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="mt-7 h-6 w-32 rounded bg-slate-200 dark:bg-slate-700" />

          <div className="mt-2 h-3 w-20 rounded bg-slate-100 dark:bg-slate-800" />

          <div className="mt-7 h-12 w-24 rounded bg-slate-200 dark:bg-slate-700" />

          <div className="mt-6 h-2 rounded-full bg-slate-100 dark:bg-slate-800" />

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="h-8 rounded bg-slate-100 dark:bg-slate-800" />
            <div className="h-8 rounded bg-slate-100 dark:bg-slate-800" />
            <div className="h-8 rounded bg-slate-100 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}