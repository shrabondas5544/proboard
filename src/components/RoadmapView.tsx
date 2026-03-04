import React, { useMemo } from 'react';
import type { Task, TaskStatus } from '../types';
import './RoadmapView.css';

interface RoadmapViewProps {
    tasks: Record<TaskStatus, Task[]>;
}

export default function RoadmapView({ tasks }: RoadmapViewProps) {
    const allTasks = useMemo(() => {
        return [...tasks.Todo, ...tasks['In Progress'], ...tasks.Done].sort(
            (a, b) => {
                const startA = new Date(a.startDate || a.createdAt || new Date()).getTime();
                const startB = new Date(b.startDate || b.createdAt || new Date()).getTime();
                return startA - startB;
            }
        );
    }, [tasks]);

    const { minDate, maxDate } = useMemo(() => {
        if (allTasks.length === 0) return { minDate: new Date(), maxDate: new Date() };

        let min = new Date(allTasks[0].startDate || allTasks[0].createdAt || new Date());
        let max = new Date(allTasks[0].dueDate || allTasks[0].createdAt || new Date());

        allTasks.forEach(task => {
            const start = new Date(task.startDate || task.createdAt || new Date());
            const due = new Date(task.dueDate || task.createdAt || new Date());
            if (start < min) min = start;
            if (due > max) max = due;
        });

        // Add some padding
        min.setDate(min.getDate() - 3);
        max.setDate(max.getDate() + 5);

        return { minDate: min, maxDate: max };
    }, [allTasks]);

    const totalDays = useMemo(() => {
        return Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 3600 * 24));
    }, [minDate, maxDate]);

    if (allTasks.length === 0) {
        return <div className="empty-roadmap">No tasks to display on roadmap.</div>;
    }

    return (
        <div className="roadmap-container">
            <div className="roadmap-grid">
                <div className="roadmap-header">
                    <div className="task-label-col">Task</div>
                    <div className="timeline-col-header" style={{ width: `${totalDays * 40}px` }}>
                        {Array.from({ length: totalDays }).map((_, i) => {
                            const d = new Date(minDate);
                            d.setDate(d.getDate() + i);
                            return (
                                <div key={i} className="date-marker">
                                    <span>{d.getDate()}/{d.getMonth() + 1}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="roadmap-body">
                    {allTasks.map(task => {
                        const sDate = task.startDate || task.createdAt || new Date().toISOString();
                        const dDate = task.dueDate || sDate;

                        const startOff = Math.floor((new Date(sDate).getTime() - minDate.getTime()) / (1000 * 3600 * 24));
                        const duration = Math.max(1, Math.floor((new Date(dDate).getTime() - new Date(sDate).getTime()) / (1000 * 3600 * 24)) + 1);

                        let color = '#818cf8'; // Todo
                        if (task.status === 'In Progress') color = '#f59e0b';
                        if (task.status === 'Done') color = '#22c55e';

                        return (
                            <div className="roadmap-row" key={task.id}>
                                <div className="task-label-col">
                                    <span className="task-title-truncate" title={task.title}>{task.title}</span>
                                </div>
                                <div className="timeline-col" style={{ width: `${totalDays * 40}px` }}>
                                    <div
                                        className="gantt-bar"
                                        style={{
                                            left: `${startOff * 40}px`,
                                            width: `${duration * 40}px`,
                                            backgroundColor: color
                                        }}
                                    >
                                        <span className="bar-label">{duration}d</span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
