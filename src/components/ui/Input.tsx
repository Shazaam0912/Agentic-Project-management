import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, leftIcon, rightIcon, fullWidth, ...props }, ref) => {
        return (
            <div className={clsx("flex flex-col gap-1.5", fullWidth && "w-full")}>
                {label && (
                    <label className="text-sm font-semibold text-gray-700">
                        {label}
                        {props.required && <span className="text-danger-500 ml-1">*</span>}
                    </label>
                )}

                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {leftIcon}
                        </div>
                    )}

                    <input
                        ref={ref}
                        className={clsx(
                            "w-full px-4 py-2.5 bg-white border rounded-xl text-gray-900 placeholder-gray-400",
                            "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
                            "transition-all duration-200",
                            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50",
                            error ? "border-danger-300 focus:ring-danger/50 focus:border-danger" : "border-gray-300",
                            leftIcon && "pl-10",
                            rightIcon && "pr-10",
                            className
                        )}
                        {...props}
                    />

                    {rightIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {rightIcon}
                        </div>
                    )}
                </div>

                {(error || helperText) && (
                    <p className={clsx(
                        "text-xs",
                        error ? "text-danger-600" : "text-gray-500"
                    )}>
                        {error || helperText}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

