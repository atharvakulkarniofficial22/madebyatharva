export default function Loading() {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink" role="status" aria-label="Loading">
      <div className="h-px w-40 overflow-hidden bg-line2">
        <div className="h-full w-1/2 animate-pulse bg-signal" />
      </div>
    </div>
  );
}
