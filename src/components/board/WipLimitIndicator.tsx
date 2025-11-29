import clsx from 'clsx';

interface WipLimitIndicatorProps {
    current: number;
    limit?: number;
    showWarning?: boolean;
}

export const WipLimitIndicator = ({ current, limit, showWarning = true }: WipLimitIndicatorProps) => {
    if (!limit) return null;

    const percentage = (current / limit) * 100;
    const isOver = current > limit;
    const isNear = percentage >= 80 && !isOver;

    return (
        <div className="flex items-center gap-2">
            <div
                className={clsx(
                    'px-2 py-1 rounded-full text-xs font-semibold transition-all',
                    isOver && 'bg-red-500/20 text-red-400',
                    isNear && 'bg-yellow-500/20 text-yellow-400',
                    !isOver && !isNear && 'bg-green-500/20 text-green-400'
                )}
                title={isOver ? 'WIP limit exceeded!' : isNear ? 'Approaching WIP limit' : 'Within WIP limit'}
            >
                {current}/{limit}
            </div>

            {showWarning && isOver && (
                <svg
                    className="w-4 h-4 text-red-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                </svg>
            )}
        </div>
    );
};
