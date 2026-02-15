import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  background?: 'default' | 'muted' | 'accent';
}

export function Section({ 
  id, 
  children, 
  className, 
  containerClassName,
  background = 'default' 
}: SectionProps) {
  const bgClasses = {
    default: 'bg-background',
    muted: 'bg-muted/30',
    accent: 'bg-accent/10'
  };

  return (
    <section 
      id={id} 
      className={cn('py-16 md:py-24 lg:py-32', bgClasses[background], className)}
    >
      <div className={cn('container', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
