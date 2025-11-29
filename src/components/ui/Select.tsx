import React from 'react';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    fullWidth?: boolean;
    options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, helperText, fullWidth, options, ...props }, ref) => {
        return (
            <div className={clsx("flex flex-col gap-1.5", fullWidth && "w-full")}>
                {label && (
                    <label className="text-sm font-semibold text-gray-700">
                        {label}
                        {props.required && <span className="text-danger-500 ml-1">*</span>}
                    </label>
                )}

                <div className="relative">
                    <select
                        ref={ref}
                        className={clsx(
                            "w-full px-4 py-2.5 bg-white border rounded-xl text-gray-900 appearance-none",
                            "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
                            "transition-all duration-200 pr-10",
                            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50",
                            error ? "border-danger-300 focus:ring-danger/50 focus:border-danger" : "border-gray-300",
                            className
                        )}
                        {...props}
                    >
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <ChevronDown className="w-5 h-5" />
                    </div>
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

Select.displayName = 'Select';
