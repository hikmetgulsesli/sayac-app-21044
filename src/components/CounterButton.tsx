import { Minus, Plus, RotateCcw } from 'lucide-react';

type CounterButtonVariant = 'increment' | 'decrement' | 'reset';

interface CounterButtonProps {
  variant: CounterButtonVariant;
  onClick: () => void;
  disabled?: boolean;
}

export default function CounterButton({ variant, onClick, disabled }: CounterButtonProps) {
  const getIcon = () => {
    switch (variant) {
      case 'increment':
        return <Plus size={24} />;
      case 'decrement':
        return <Minus size={24} />;
      case 'reset':
        return <RotateCcw size={20} />;
    }
  };

  const getLabel = () => {
    switch (variant) {
      case 'increment':
        return 'Arttır';
      case 'decrement':
        return 'Azalt';
      case 'reset':
        return 'Sıfırla';
    }
  };

  const getButtonStyles = () => {
    switch (variant) {
      case 'increment':
        return 'w-16 h-16 rounded-2xl bg-[#00288e] text-white hover:bg-[#0036a8] active:scale-95 shadow-lg shadow-[#00288e]/20';
      case 'decrement':
        return 'w-14 h-14 rounded-xl bg-[#e0e3e5] text-[#191c1e] hover:bg-[#d8dadc] active:scale-95';
      case 'reset':
        return 'px-5 py-2.5 rounded-full bg-[#e0e3e5] text-[#444653] hover:bg-[#d8dadc] active:scale-95 flex items-center gap-2 text-sm font-medium';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={getLabel()}
      className={`flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00288e] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${getButtonStyles()}`}
    >
      {getIcon()}
      {variant === 'reset' && <span>{getLabel()}</span>}
    </button>
  );
}
