import { useState } from 'react';
import { Bell, Settings } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { CreateTaskModal } from '../modals/CreateTaskModal';
import { StatsDetailModal } from '../dashboard/StatsDetailModal';
import clsx from 'clsx';

export const TopBar = () => {
    const { activePage, notifications, teamMembers, projects, setActivePage } = useData();
    const unreadCount = notifications.filter(n => !n.read).length;
    const [showCreateTask, setShowCreateTask] = useState(false);
    const [showTeamModal, setShowTeamModal] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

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

    // Aggregate tasks for the modal
    const allTasks = projects.flatMap(p => Object.values(p.boardData.tasks));

    return (
        <>
            <div className="h-16 flex items-center justify-between px-8 pt-4 border-b border-gray-200 bg-white">
                {/* Left: Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm">
                    {breadcrumbs.map((crumb, index) => (
                        <div key={index} className="flex items-center gap-2">
                            {index > 0 && <span className="text-gray-400">/</span>}
                            <span className={index === breadcrumbs.length - 1 ? "font-bold text-gray-900" : "text-gray-500"}>
                                {crumb}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4">
                    {/* Team Members Stack */}
                    <div
                        className="flex items-center -space-x-2 mr-2 cursor-pointer group"
                        onClick={() => setShowTeamModal(true)}
                    >
                        {teamMembers.slice(0, 3).map((member, i) => (
                            <div key={member.id} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center overflow-hidden shadow-sm hover:scale-110 transition-transform relative z-10 hover:z-20">
                                <div
                                    className="w-full h-full flex items-center justify-center text-white text-xs font-bold"
                                    style={{ backgroundColor: member.avatar }}
                                >
                                    {member.name.substring(0, 2)}
                                </div>
                            </div>
                        ))}
                        {teamMembers.length > 3 && (
                            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shadow-sm z-0 group-hover:bg-gray-200 transition-colors">
                                +{teamMembers.length - 3}
                            </div>
                        )}
                    </div>

                    <div className="h-6 w-px bg-gray-200 mx-1" />

                    {/* Notifications Dropdown */}
                    <div className="relative">
                        <button
                            className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-all relative"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                            )}
                        </button>

                        {showNotifications && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                                <div className="absolute right-0 mt-2 w-96 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                                    <div className="p-4 border-b border-gray-100 bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold text-gray-900">Notifications</h3>
                                            {unreadCount > 0 && (
                                                <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">
                                                    {unreadCount} new
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.slice(0, 5).map((notif) => (
                                            <div
                                                key={notif.id}
                                                className={clsx(
                                                    "p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer",
                                                    !notif.read && "bg-blue-50/50"
                                                )}
                                            >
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
                                    <div className="p-3 border-t border-gray-100 bg-gray-50">
                                        <button className="w-full text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                                            View all notifications
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <button
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-all"
                        onClick={() => setActivePage('settings')}
                    >
                        <Settings className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <CreateTaskModal
                isOpen={showCreateTask}
                onClose={() => setShowCreateTask(false)}
            />

            {/* Reuse StatsDetailModal for Team Analytics */}
            <StatsDetailModal
                isOpen={showTeamModal}
                onClose={() => setShowTeamModal(false)}
                type="employees"
                data={{
                    projects,
                    tasks: allTasks,
                    teamMembers
                }}
            />
        </>
    );
};
