import React from 'react';
import { CloseIcon } from './Icons';

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  onClick?: () => void;
}> = ({ children, className = '', elevated = false, onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-xl border border-[#292929] ${
      elevated ? 'bg-[#181818]' : 'bg-[#111111]'
    } ${onClick ? 'cursor-pointer active:bg-[#181818] transition-colors' : ''} ${className}`}
  >
    {children}
  </div>
);

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  heightClass?: string;
}> = ({ value, max = 100, heightClass = 'h-1.5' }) => {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div className={`w-full overflow-hidden rounded-full bg-[#292929] ${heightClass}`}>
      <div
        className="h-full rounded-full bg-white transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}> = ({ title, subtitle, action }) => (
  <div className="flex items-end justify-between gap-3 mb-3">
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">{title}</h2>
      {subtitle && <p className="text-xs text-[#A3A3A3] mt-0.5">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: 'default' | 'solid' | 'muted';
}> = ({ children, variant = 'default' }) => {
  const styles =
    variant === 'solid'
      ? 'bg-white text-black border-white'
      : variant === 'muted'
      ? 'bg-[#0A0A0A] text-[#666666] border-[#292929]'
      : 'bg-[#181818] text-[#A3A3A3] border-[#292929]';
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase ${styles}`}
    >
      {children}
    </span>
  );
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md';
  }
> = ({ variant = 'primary', size = 'md', className = '', children, ...props }) => {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors disabled:opacity-40 disabled:pointer-events-none select-none';
  const sizing = size === 'sm' ? 'min-h-[36px] px-3 text-xs' : 'min-h-[44px] px-4 text-sm';
  const variants = {
    primary: 'bg-white text-black hover:bg-[#E5E5E5] active:bg-[#D4D4D4]',
    secondary: 'bg-[#181818] text-white border border-[#292929] hover:bg-[#222222]',
    ghost: 'bg-transparent text-[#A3A3A3] hover:text-white hover:bg-[#181818]',
    danger: 'bg-[#181818] text-white border border-[#525252] hover:bg-white hover:text-black',
  };
  return (
    <button className={`${base} ${sizing} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className = '',
  ...props
}) => (
  <input
    className={`w-full min-h-[44px] rounded-lg border border-[#292929] bg-[#0A0A0A] px-3 text-sm text-white placeholder-[#666666] focus:border-white focus:outline-none ${className}`}
    {...props}
  />
);

export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className = '',
  ...props
}) => (
  <textarea
    className={`w-full rounded-lg border border-[#292929] bg-[#0A0A0A] p-3 text-sm text-white placeholder-[#666666] focus:border-white focus:outline-none ${className}`}
    {...props}
  />
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({
  className = '',
  children,
  ...props
}) => (
  <select
    className={`w-full min-h-[44px] rounded-lg border border-[#292929] bg-[#0A0A0A] px-3 text-sm text-white focus:border-white focus:outline-none ${className}`}
    {...props}
  >
    {children}
  </select>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <Card className="p-6 text-center">
    <p className="text-sm font-medium text-white">{title}</p>
    <p className="text-xs text-[#666666] mt-1 max-w-xs mx-auto">{description}</p>
    {action && <div className="mt-4 flex justify-center">{action}</div>}
  </Card>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4">
      <div className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-[#292929] bg-[#111111] max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-[#292929] px-4 py-3.5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A3A3A3] hover:bg-[#181818] hover:text-white"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="overflow-y-auto p-4 pb-safe">{children}</div>
      </div>
    </div>
  );
};
