import { Layout, Calendar, MessageSquare, Settings, Users, FolderKanban, Inbox, FileText, ChevronLeft, ChevronRight, Home, Search, HelpCircle } from 'lucide-react';
import clsx from 'clsx';
import { useData } from '../../context/DataContext';

import { useState } from 'react';

export const Sidebar = () => {
    const { activePage, setActivePage, notifications } = useData();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const navItems = [
        { icon: Home, label: 'Overview', id: 'dashboard' },
        { icon: FolderKanban, label: 'Tasks', id: 'projects' },
        { icon: Calendar, label: 'Calendar', id: 'calendar' },
        { icon: MessageSquare, label: 'Chat', id: 'chat' },
        { icon: FileText, label: 'Reporting', id: 'documents' },
        { icon: Users, label: 'Workflow', id: 'team' },
    ];

    const toolItems = [
        { icon: Inbox, label: 'Notifications', id: 'inbox', badge: notifications.filter(n => !n.read).length },
        { icon: Users, label: 'Members', id: 'members' },
        { icon: Inbox, label: 'Inbox', id: 'messages' },
        { icon: Layout, label: 'Integrations', id: 'integrations' },
    ];

    return (
        <div className={clsx(
            "h-full bg-sidebar flex flex-col transition-all duration-300 border-r border-border",
            isCollapsed ? "w-16" : "w-64"
        )}>
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 mb-4">
                {!isCollapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md">
                            <Layout className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-text text-sm leading-none">Tasklify <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-semibold">Pro</span></span>
                            <span className="text-[10px] text-muted">landerstudio@gmail.com</span>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-muted hover:text-text"
                >
                    {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
            </div>

            {/* Search */}
            {!isCollapsed && (
                <div className="px-4 mb-6">
                    <div className="relative">
                        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-white border border-border rounded-lg pl-9 pr-3 py-2 text-sm text-text placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted text-xs">/</span>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-2 space-y-6">
                {/* Main Menu */}
                <div>
                    {!isCollapsed && <h3 className="px-3 text-xs font-medium text-muted mb-2">Dashboard</h3>}
                    <nav className="space-y-0.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activePage === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActivePage(item.id as any)}
                                    className={clsx(
                                        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium relative',
                                        isActive
                                            ? 'bg-white text-text shadow-sm'
                                            : 'text-muted hover:text-text hover:bg-gray-100/70'
                                    )}
                                >
                                    <Icon className={clsx("w-5 h-5 flex-shrink-0", isActive ? "text-text" : "text-muted")} />
                                    {!isCollapsed && <span className="flex-1 text-left">{item.label}</span>}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Tools Menu */}
                <div>
                    {!isCollapsed && <h3 className="px-3 text-xs font-medium text-muted mb-2">Tools</h3>}
                    <nav className="space-y-0.5">
                        {toolItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.id}
                                    className={clsx(
                                        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium relative text-muted hover:text-text hover:bg-gray-100/70'
                                    )}
                                >
                                    <Icon className="w-5 h-5 flex-shrink-0" />
                                    {!isCollapsed && <span className="flex-1 text-left">{item.label}</span>}
                                    {!isCollapsed && item.badge && item.badge > 0 && (
                                        <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 mt-auto">
                <div className="space-y-1">
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted hover:text-text hover:bg-gray-100/70 transition-colors">
                        <HelpCircle className="w-5 h-5" />
                        {!isCollapsed && <span>Help Center</span>}
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted hover:text-text hover:bg-gray-100/70 transition-colors">
                        <Settings className="w-5 h-5" />
                        {!isCollapsed && <span>Settings</span>}
                    </button>
                </div>

                {!isCollapsed && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-border shadow-sm">
                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" alt="User" className="w-8 h-8 rounded-lg" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold text-text truncate">David Johnson</div>
                                <div className="text-xs text-muted truncate">davidj@gmail.com</div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
