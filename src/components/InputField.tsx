import type { InputFieldProps } from '../types/components'

function InputField({ label, name, value, onChange, unit, error }: InputFieldProps) {
  const errorId = `${name}-error`

  return (
    <div>
      <label htmlFor={name} className="text-sm text-slate-500">
        {label}
      </label>
      <div
        className={`mt-1.5 flex items-center gap-2 rounded-xl border bg-white px-4 transition focus-within:ring-4 ${
          error
            ? 'border-red-400 focus-within:ring-red-100'
            : 'border-slate-200 focus-within:border-indigo-500 focus-within:ring-indigo-100'
        }`}
      >
        <input
          id={name}
          name={name}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="w-full min-w-0 bg-transparent py-3 text-lg font-semibold text-slate-900 outline-none"
        />
        {unit && <span className="shrink-0 text-slate-500">{unit}</span>}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
