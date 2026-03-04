import { Clock, Flag, CheckCircle2, Trash2 } from 'lucide-react';
import type { Task, TaskStatus } from '../types';
import './TaskCard.css';

interface TaskCardProps {
    task: Task;
    onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
    onDelete: (taskId: string) => void;
}

const priorityColors: Record<string, string> = {
    High: '#ef4444',
    Medium: '#f59e0b',
    Low: '#22c55e',
};

const statusOptions: TaskStatus[] = ['Todo', 'In Progress', 'Done'];

export default function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
    const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
    });

    return (
        <div
            className={`task-card priority-${task.priority.toLowerCase()}`}
            draggable
            onDragStart={(e) => {
                e.dataTransfer.setData('taskId', task.id);
                e.dataTransfer.effectAllowed = 'move';
            }}
        >
            <div className="task-card-header">
                <span
                    className="priority-badge"
                    style={{ '--priority-color': priorityColors[task.priority] } as React.CSSProperties}
                >
                    <Flag size={11} />
                    {task.priority}
                </span>
                {task.status === 'Done' && (
                    <CheckCircle2 size={16} className="done-icon" />
                )}
            </div>

            <h4 className="task-card-title">{task.title}</h4>

            <div className="task-card-footer">
                <span className="task-date">
                    <Clock size={12} />
                    {formattedDate}
                </span>
                <div className="task-card-actions">
                    <select
                        className="status-select"
                        value={task.status}
                        onChange={(e) =>
                            onStatusChange(task.id, e.target.value as TaskStatus)
                        }
                    >
                        {statusOptions.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                    <button
                        className="delete-task-btn"
                        onClick={() => onDelete(task.id)}
                        aria-label="Delete Task"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
