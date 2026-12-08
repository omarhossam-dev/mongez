import type { InputHTMLAttributes } from 'react';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  counterText?: string;
  helperText?: string;
}

export default function TextInput({
  id,
  label,
  counterText,
  helperText,
  className = '',
  ...props
}: TextInputProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label htmlFor={id} className="block text-sm font-extrabold text-slate-800">
          {label}
        </label>
        {counterText && (
          <span className="text-xs font-bold text-slate-400" dir="ltr">
            {counterText}
          </span>
        )}
      </div>

      <input
        id={id}
        {...props}
        className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)] focus:bg-white focus:border-[var(--color-primary)] focus:outline-none text-slate-800 font-bold text-sm sm:text-base transition-colors ${className}`}
      />

      {helperText && (
        <p className="mt-1 text-xs font-semibold text-slate-400">{helperText}</p>
      )}
    </div>
  );
}