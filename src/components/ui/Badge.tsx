import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20',
        secondary: 'bg-accent-secondary/10 text-accent-secondary border border-accent-secondary/20',
        success: 'bg-accent-success/10 text-accent-success border border-accent-success/20',
        warning: 'bg-accent-warning/10 text-accent-warning border border-accent-warning/20',
        error: 'bg-accent-error/10 text-accent-error border border-accent-error/20',
        outline: 'bg-transparent text-text-secondary border border-border-primary hover:border-accent-primary/50 hover:text-text-primary',
        ghost: 'bg-bg-tertiary text-text-secondary hover:bg-bg-card hover:text-text-primary',
      },
      size: {
        default: 'px-2.5 py-0.5 text-xs',
        sm: 'px-2 py-0.5 text-[10px]',
        lg: 'px-3 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  children: ReactNode;
  dot?: boolean;
  dotColor?: string;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, dot, dotColor, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: dotColor || 'currentColor' }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
);
Badge.displayName = 'Badge';

export { Badge, badgeVariants };