/**
 * Small dial/knob-styled control for tray settings.
 * @param {{ label: string, value: string, options: Array<{ value: string, label: string }>, onChange: (v: string) => void, disabled?: boolean, id: string }} props
 */
export default function ControlDial({
  label,
  value,
  options,
  onChange,
  disabled = false,
  id,
}) {
  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      <label
        htmlFor={id}
        className="font-sans text-xs text-muted-warm uppercase tracking-wider"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="appearance-none w-full min-h-11 pl-3 pr-8 py-2 rounded-full border border-warm bg-darkroom-surface text-cream-text font-sans text-sm shadow-tray cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent disabled:opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23D9A35C' d='M3 4.5L6 7.5L9 4.5'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 0.75rem center",
          }}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}