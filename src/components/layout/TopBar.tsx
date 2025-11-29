import { Bell, Settings, Plus } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Dropdown } from '../ui/Dropdown';
import { Badge } from '../ui/Badge';
import clsx from 'clsx';

export const TopBar = () => {
    const { activePage, notifications } = useData();
    const unreadCount = notifications.filter(n => !n.read).length;

    const pageBreadcrumbs: Record<string, string[]> = {
        dashboard: ['Dashboard', 'Overview'],
        projects: ['Dashboard', 'Tasks'],
        inbox: ['Dashboard', 'Inbox'],
        chat: ['Dashboard', 'Chat'],
        documents: ['Dashboard', 'Reporting'],
        calendar: ['Dashboard', 'Calendar'],
        team: ['Dashboard', 'Workflow'],
        settings: ['Dashboard', 'Settings'],
    };

    const breadcrumbs = pageBreadcrumbs[activePage] || ['Dashboard', 'Overview'];

    return (
        <div className="h-16 flex items-center justify-between px-8 pt-4 border-b border-gray-200 bg-white">
            {/* Left: Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm">
                {breadcrumbs.map((crumb, index) => (
                    <div key={index} className="flex items-center gap-2">
                        {index > 0 && <span className="text-gray-400">/</span>}
                        <span className={index === breadcrumbs.length - 1 ? "font-semibold text-gray-900" : "text-gray-500"}>
                            {crumb}
                        </span>
                    </div>
                ))}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                {/* Team Members (Mock) */}
                <div className="flex items-center -space-x-2 mr-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center overflow-hidden shadow-sm hover:scale-110 transition-transform">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" className="w-full h-full" />
                        </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600 shadow-sm hover:scale-110 transition-all cursor-pointer">
                        +4
                    </div>
                </div>

                {/* Settings */}
                <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-700 hover:text-gray-900">
                    <Settings className="w-5 h-5" />
                </button>

                {/* Notifications */}
                <Dropdown
                    trigger={
                        <div className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer text-gray-700 hover:text-gray-900">
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 bg-red-500 w-2 h-2 rounded-full border-2 border-white"></span>
                            )}
                        </div>
                    }
                    align="end"
                >
                    <div className="w-80 max-h-96 overflow-y-auto bg-white border border-gray-200 shadow-xl rounded-xl">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                            <h3 className="font-semibold text-gray-900">Notifications</h3>
                            {unreadCount > 0 && (
                                <Badge variant="default">{unreadCount} new</Badge>
                            )}
                        </div>
                        <div className="p-2">
                            {notifications.slice(0, 5).map(notif => (
                                <div key={notif.id} className={clsx(
                                    "p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer mb-1",
                                    notif.read && "opacity-60"
                                )}>
                                    <div className="flex items-start gap-3">
                                        <div className={clsx(
                                            "w-2 h-2 rounded-full mt-1.5",
                                            notif.read ? "bg-gray-300" : "bg-primary"
                                        )} />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 mb-0.5">{notif.title}</p>
                                            <p className="text-xs text-gray-500 truncate">{notif.message}</p>
                                            <p className="text-xs text-gray-400 mt-1">{notif.timestamp}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Dropdown>

                {/* Create Task Button */}
                <button className="flex items-center gap-2 bg-white hover:bg-gray-50 border-2 border-primary text-primary px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md ml-2">
                    <Plus className="w-4 h-4" />
                    Create Task
                </button>
            </div>
        </div>
    );
};
