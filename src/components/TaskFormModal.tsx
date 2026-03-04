import React, { useState } from 'react';
import Modal from './Modal';
import type { TaskStatus, TaskPriority } from '../types';

interface TaskFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (task: { title: string; status: TaskStatus; priority: TaskPriority; startDate: string; dueDate: string }) => void;
    initialStatus?: TaskStatus;
}

export default function TaskFormModal({ isOpen, onClose, onSubmit, initialStatus = 'Todo' }: TaskFormModalProps) {
    const [title, setTitle] = useState('');
    const [status, setStatus] = useState<TaskStatus>(initialStatus);
    const [priority, setPriority] = useState<TaskPriority>('Medium');
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

    // Default due date to one week from today
    const defaultDue = new Date();
    defaultDue.setDate(defaultDue.getDate() + 7);
    const [dueDate, setDueDate] = useState(defaultDue.toISOString().split('T')[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSubmit({ title: title.trim(), status, priority, startDate, dueDate });
        setTitle('');
        setStatus(initialStatus);
        setPriority('Medium');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Task">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label" htmlFor="task-title">Task Title</label>
                    <input
                        id="task-title"
                        type="text"
                        className="form-input"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Update landing page copy"
                        autoFocus
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="task-status">Status</label>
                    <select
                        id="task-status"
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as TaskStatus)}
                    >
                        <option value="Todo">Todo</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="task-priority">Priority</label>
                    <select
                        id="task-priority"
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <div className="form-group" style={{ flex: 1 }}>
                        <label className="form-label" htmlFor="task-start-date">Start Date</label>
                        <input
                            id="task-start-date"
                            type="date"
                            className="form-input"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                        <label className="form-label" htmlFor="task-due-date">Due Date</label>
                        <input
                            id="task-due-date"
                            type="date"
                            className="form-input"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Create Task</button>
                </div>
            </form>
        </Modal>
    );
}
