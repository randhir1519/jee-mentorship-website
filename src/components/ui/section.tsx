import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  containerClassName?: string;
}

export const Section = React.forwardRef<HTMLDivElement, SectionProps>(
  ({ className, containerClassName, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("py-20 md:py-32", className)}
        {...props}
      >
        <div className={cn("container mx-auto px-4 md:px-6 max-w-7xl", containerClassName)}>
          {children}
        </div>
      </section>
    );
  }
);
Section.displayName = "Section";
