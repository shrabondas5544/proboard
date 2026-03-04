import { ListTodo, Loader, CheckCheck } from 'lucide-react';
import type { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';
import './TaskBoard.css';

interface TaskBoardProps {
    groupedTasks: Record<TaskStatus, Task[]>;
    onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
    onDeleteTask: (taskId: string) => void;
}

const columnConfig: { status: TaskStatus; icon: React.ReactNode; accent: string }[] = [
    { status: 'Todo', icon: <ListTodo size={18} />, accent: '#818cf8' },
    { status: 'In Progress', icon: <Loader size={18} />, accent: '#f59e0b' },
    { status: 'Done', icon: <CheckCheck size={18} />, accent: '#22c55e' },
];

export default function TaskBoard({ groupedTasks, onStatusChange, onDeleteTask }: TaskBoardProps) {
    return (
        <div className="task-board">
            {columnConfig.map(({ status, icon, accent }) => (
                <div
                    key={status}
                    className="board-column"
                    onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                    }}
                    onDrop={(e) => {
                        e.preventDefault();
                        const taskId = e.dataTransfer.getData('taskId');
                        if (taskId) {
                            onStatusChange(taskId, status);
                        }
                    }}
                >
                    <div className="column-header" style={{ '--accent': accent } as React.CSSProperties}>
                        <span className="column-icon">{icon}</span>
                        <h3 className="column-title">{status}</h3>
                        <span className="column-count">{groupedTasks[status].length}</span>
                    </div>
                    <div className="column-body">
                        {groupedTasks[status].length === 0 ? (
                            <p className="empty-column">No tasks</p>
                        ) : (
                            groupedTasks[status].map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onStatusChange={onStatusChange}
                                    onDelete={onDeleteTask}
                                />
                            ))
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
