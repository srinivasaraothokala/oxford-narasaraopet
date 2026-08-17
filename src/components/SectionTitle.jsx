import React from 'react';
import { cn } from '../utils/cn';

export const SectionTitle = ({
  title,
  subtitle,
  badge,
  align = 'center',
  className = '',
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={cn('flex flex-col mb-8 md:mb-12', alignmentClasses[align], className)}>
      {badge && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-accent uppercase bg-red-50 rounded-full border border-red-200">
          {badge}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-primary leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-text-secondary max-w-2xl font-body">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
