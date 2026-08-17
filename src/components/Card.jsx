import React from 'react';
import { cn } from '../utils/cn';

export const Card = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-xl transition-all duration-200 p-6';

  const variants = {
    default: 'bg-white border border-slate-200 shadow-sm hover:shadow-md',
    secondary: 'bg-surface-secondary border border-slate-200',
    glass: 'glass-card shadow-sm',
  };

  return (
    <div
      className={cn(baseStyles, variants[variant] || variants.default, className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
