/**
 * Empty tray state before first generation.
 */
export default function EmptyTray() {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center border border-dashed border-warm rounded-lg bg-darkroom-surface/30"
      role="status"
    >
      <div
        className="w-16 h-12 mb-5 border-2 border-amber-accent/30 rounded-sm relative shadow-tray"
        aria-hidden="true"
      >
        <div className="absolute inset-x-2 top-2 h-1 bg-amber-accent/20 rounded" />
        <div className="absolute inset-x-3 top-4 h-1 bg-amber-accent/15 rounded" />
      </div>
      <h2 className="font-serif text-xl text-cream-text mb-2">
        The tray is empty
      </h2>
      <p className="font-sans text-sm text-muted-warm max-w-xs leading-relaxed">
      </p>
    </div>
  );
}
