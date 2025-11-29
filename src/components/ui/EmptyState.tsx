import { type ReactNode } from 'react';
import clsx from 'clsx';

interface EmptyStateProps {
    icon: ReactNode;
    title: string;
    description: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}

export const EmptyState = ({ icon, title, description, action, className }: EmptyStateProps) => {
    return (
        <div className={clsx('flex flex-col items-center justify-center p-12 text-center', className)}>
            <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center text-muted mb-4">
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-muted mb-6 max-w-md">{description}</p>
            {action && (
                <button
                    onClick={action.onClick}
                    className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
};
