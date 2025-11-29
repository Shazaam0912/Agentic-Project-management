import { CheckCircle2, Circle, Clock, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { useData } from '../../context/DataContext';

interface Task {
    id: string;
    title: string;
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
    assignee?: {
        name: string;
        avatar?: string;
    };
    completed?: boolean;
}

interface MyTasksWidgetProps {
    tasks: Task[];
}

export const MyTasksWidget = ({ tasks }: MyTasksWidgetProps) => {
    const { setActivePage } = useData();

    return (
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text">My Tasks</h3>
                <button
                    onClick={() => setActivePage('projects')}
                    className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
                >
                    View All
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
            <div className="space-y-3">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className={clsx(
                            "flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group border border-transparent hover:border-gray-100",
                            task.completed && "opacity-60"
                        )}
                    >
                        <button className="flex-shrink-0">
                            {task.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : (
                                <Circle className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
                            )}
                        </button>
                        <div className="flex-1 min-w-0">
                            <p className={clsx(
                                "text-sm font-medium truncate",
                                task.completed ? "line-through text-muted" : "text-text"
                            )}>
                                {task.title}
                            </p>
                            {task.dueDate && (
                                <div className="flex items-center gap-1 mt-1 text-xs text-muted">
                                    <Clock className="w-3 h-3" />
                                    <span>{task.dueDate}</span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'warning' : 'default'}>
                                {task.priority}
                            </Badge>
                            {task.assignee && (
                                <Avatar fallback={task.assignee.name.charAt(0)} size="sm" />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
