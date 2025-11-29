import clsx from 'clsx';
import { User } from 'lucide-react';

interface AvatarProps {
    src?: string;
    fallback?: string;
    alt?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    status?: 'online' | 'offline' | 'busy' | 'away';
    className?: string;
}

export const Avatar = ({ src, fallback, alt, size = 'md', status, className }: AvatarProps) => {
    const sizes = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
    };

    const statusColors = {
        online: 'bg-green-500',
        offline: 'bg-gray-500',
        busy: 'bg-red-500',
        away: 'bg-yellow-500',
    };

    return (
        <div className={clsx("relative inline-block", className)}>
            <div className={clsx(
                "relative flex shrink-0 overflow-hidden rounded-full bg-surface border border-border items-center justify-center font-bold text-white",
                sizes[size]
            )}>
                {src ? (
                    <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />
                ) : (
                    fallback ? (
                        <span style={{ backgroundColor: fallback.startsWith('#') ? fallback : undefined }}>
                            {fallback.substring(0, 2).toUpperCase()}
                        </span>
                    ) : (
                        <User className="h-1/2 w-1/2 text-muted" />
                    )
                )}
            </div>
            {status && (
                <span className={clsx(
                    "absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background",
                    statusColors[status]
                )} />
            )}
        </div>
    );
};
