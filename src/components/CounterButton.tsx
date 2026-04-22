import { ReactNode } from 'react';

interface CounterButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
  ariaLabel: string;
  variant?: 'primary' | 'secondary';
}

export function CounterButton({
  onClick,
  disabled = false,
  children,
  ariaLabel,
  variant = 'primary',
}: CounterButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center
    px-6 py-3
    text-base font-semibold
    rounded-btn
    transition-all duration-200 ease-out
    focus:outline-none focus:ring-3 focus:ring-offset-2
    min-w-[44px] min-h-[44px]
  `;

  const variantClasses = disabled
    ? 'bg-disabled text-text-secondary cursor-not-allowed'
    : variant === 'primary'
    ? 'bg-primary-800 text-white hover:bg-primary-700 hover:scale-105 hover:shadow-btn-hover active:scale-98 focus:ring-primary-500'
    : 'bg-surface border-2 border-border text-text-primary hover:bg-gray-50 hover:scale-105 active:scale-98 focus:ring-secondary-500';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses}`}
    >
      {children}
    </button>
  );
}
