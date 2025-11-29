import React from 'react';
import clsx from 'clsx';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning';
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => {
    const variants = {
        default: 'bg-primary/10 text-primary border-transparent',
        secondary: 'bg-surface text-muted border-transparent',
        outline: 'text-text border-border',
        destructive: 'bg-red-500/10 text-red-500 border-transparent',
        success: 'bg-green-500/10 text-green-500 border-transparent',
        warning: 'bg-yellow-500/10 text-yellow-500 border-transparent',
    };

    return (
        <div className={clsx(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            variants[variant],
            className
        )} {...props} />
    );
};
