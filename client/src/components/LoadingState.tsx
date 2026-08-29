export function LoadingState() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

      <p className="mt-4 text-sm text-slate-500">
        Loading weather data...
      </p>
    </div>
  );
}