/**
 * Small pill label for model badges.
 * @param {{ children: React.ReactNode }} props
 */
export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-warm bg-darkroom-bg/60 px-2.5 py-0.5 font-sans text-xs text-amber-accent">
      {children}
    </span>
  );
}
