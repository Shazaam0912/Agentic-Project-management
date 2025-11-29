import { ChevronRight } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color?: 'blue' | 'green' | 'orange' | 'purple' | 'black';
    change?: any; // Keeping for compatibility but unused in new design
}

export const StatsCard = ({ title, value, change, icon, color = 'blue' }: StatsCardProps) => {
    return (
        <div className="bg-white border border-border rounded-xl p-5 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center">
                    {icon}
                </div>
                <div className="flex items-center gap-1 text-xs font-medium text-text cursor-pointer hover:underline">
                    View Details <ChevronRight className="w-3 h-3" />
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-2xl font-bold text-text">{value}</p>
                <p className="text-sm text-muted">{title}</p>
            </div>
        </div>
    );
};
