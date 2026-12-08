import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'accent' | 'danger' | 'ghost';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-primary)] text-white border-[var(--color-primary-dark)] hover:brightness-105',
  accent:
    'bg-[var(--color-accent-light)] text-[var(--color-accent-dark)] border-[var(--color-accent)]/50 hover:brightness-95',
  danger:
    'bg-[var(--color-danger-light)] text-[var(--color-danger-dark)] border-[var(--color-danger)]/50 hover:brightness-95',
  ghost:
    'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200',
};

export default function ActionButton({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      {...props}
      className={`rounded-2xl border-2 border-b-4 active:translate-y-0.5 active:border-b-2 disabled:opacity-60 transition-all flex items-center justify-center gap-2 font-extrabold cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </button>
  );
}