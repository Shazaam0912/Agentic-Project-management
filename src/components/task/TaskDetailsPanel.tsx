import { useState } from 'react';
import { X, CheckSquare, MessageCircle, Clock, Paperclip, GitBranch, Activity } from 'lucide-react';
import clsx from 'clsx';
import { type Task } from '../../context/DataContext';
import { SubTaskList } from './SubTaskList';
import { CommentThread } from './CommentThread';
import { TimeTracker } from './TimeTracker';
import { AttachmentList } from './AttachmentList';
import { DependencyGraph } from './DependencyGraph';

interface TaskDetailsPanelProps {
    task: Task;
    isOpen: boolean;
    onClose: () => void;
}

type TabType = 'overview' | 'subtasks' | 'comments' | 'time' | 'attachments' | 'dependencies' | 'activity';

export const TaskDetailsPanel = ({ task, isOpen, onClose }: TaskDetailsPanelProps) => {
    const [activeTab, setActiveTab] = useState<TabType>('overview');

    const tabs = [
        { id: 'overview', label: 'Overview', icon: Activity },
        { id: 'subtasks', label: 'Sub-tasks', icon: CheckSquare, count: task.subTasks.length },
        { id: 'comments', label: 'Comments', icon: MessageCircle, count: task.comments.length },
        { id: 'time', label: 'Time', icon: Clock, badge: `${task.loggedHours}h` },
        { id: 'attachments', label: 'Files', icon: Paperclip, count: task.attachments.length },
        { id: 'dependencies', label: 'Dependencies', icon: GitBranch },
        { id: 'activity', label: 'Activity', icon: Activity, count: task.activityLog.length },
    ];

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end" onClick={onClose}>
            <div
                className="w-full max-w-2xl bg-surface border-l border-border flex flex-col h-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">{task.content}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-hover rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-muted" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 px-6 pt-4 border-b border-border overflow-x-auto">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as TabType)}
                                className={clsx(
                                    'flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors whitespace-nowrap',
                                    activeTab === tab.id
                                        ? 'bg-primary/10 text-primary border-b-2 border-primary'
                                        : 'text-muted hover:text-white hover:bg-hover'
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                <span className="text-sm font-medium">{tab.label}</span>
                                {tab.count !== undefined && (
                                    <span className="px-1.5 py-0.5 bg-background rounded text-xs">{tab.count}</span>
                                )}
                                {tab.badge && (
                                    <span className="px-1.5 py-0.5 bg-primary/20 text-primary rounded text-xs font-semibold">
                                        {tab.badge}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-muted mb-2">Description</label>
                                <p className="text-white">{task.description || 'No description provided.'}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-muted mb-2">Priority</label>
                                    <span className={clsx(
                                        'px-3 py-1 rounded-full text-xs font-medium',
                                        task.priority === 'high' && 'bg-red-500/20 text-red-400',
                                        task.priority === 'medium' && 'bg-yellow-500/20 text-yellow-400',
                                        task.priority === 'low' && 'bg-green-500/20 text-green-400'
                                    )}>
                                        {task.priority.toUpperCase()}
                                    </span>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-muted mb-2">Assignee</label>
                                    <p className="text-white">{task.assignee || 'Unassigned'}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-muted mb-2">Due Date</label>
                                    <p className="text-white">{task.dueDate || 'No due date'}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-muted mb-2">Estimated Time</label>
                                    <p className="text-white">{task.estimatedHours ? `${task.estimatedHours}h` : 'Not set'}</p>
                                </div>
                            </div>

                            {task.tags.length > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-muted mb-2">Tags</label>
                                    <div className="flex flex-wrap gap-2">
                                        {task.tags.map((tag) => (
                                            <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'subtasks' && <SubTaskList task={task} />}
                    {activeTab === 'comments' && <CommentThread task={task} />}
                    {activeTab === 'time' && <TimeTracker task={task} />}
                    {activeTab === 'attachments' && <AttachmentList task={task} />}
                    {activeTab === 'dependencies' && <DependencyGraph task={task} />}
                    {activeTab === 'activity' && (
                        <div className="space-y-4">
                            {task.activityLog.map((entry) => (
                                <div key={entry.id} className="flex gap-3 p-3 bg-background rounded-lg">
                                    <div className="flex-1">
                                        <p className="text-sm text-white">
                                            <span className="font-medium">{entry.userName}</span>
                                            {' '}
                                            <span className="text-muted">{entry.action}</span>
                                            {entry.field && <span className="text-muted"> {entry.field}</span>}
                                        </p>
                                        {(entry.oldValue || entry.newValue) && (
                                            <p className="text-xs text-muted mt-1">
                                                {entry.oldValue && <span className="line-through">{entry.oldValue}</span>}
                                                {entry.oldValue && entry.newValue && ' → '}
                                                {entry.newValue && <span className="text-primary">{entry.newValue}</span>}
                                            </p>
                                        )}
                                        <p className="text-xs text-muted mt-1">{new Date(entry.timestamp).toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
