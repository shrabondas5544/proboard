import React, { useMemo } from 'react';
import type { Task, TaskStatus, ProjectStats } from '../types';
import './DashboardView.css';

interface DashboardViewProps {
    tasks: Record<TaskStatus, Task[]>;
    stats: ProjectStats;
}

export default function DashboardView({ tasks, stats }: DashboardViewProps) {
    const allTasks = [...tasks.Todo, ...tasks['In Progress'], ...tasks.Done];

    const priorityCounts = useMemo(() => {
        let h = 0, m = 0, l = 0;
        allTasks.forEach(t => {
            if (t.priority === 'High') h++;
            if (t.priority === 'Medium') m++;
            if (t.priority === 'Low') l++;
        });
        return { h, m, l };
    }, [allTasks]);

    const radius = 50;
    const circumference = 2 * Math.PI * radius;

    // Status SVG pie chart prep
    const total = allTasks.length || 1;
    const todoPct = tasks.Todo.length / total;
    const ipPct = tasks['In Progress'].length / total;
    const donePct = tasks.Done.length / total;

    return (
        <div className="analytics-dashboard">
            <div className="dashboard-grid">
                {/* Status Distribution */}
                <div className="chart-card">
                    <h3 className="chart-title">Status Distribution</h3>
                    <div className="pie-chart-container">
                        <svg width="140" height="140" viewBox="0 0 120 120">
                            <circle r={radius} cx="60" cy="60" fill="transparent" stroke="#1a1a2e" strokeWidth="16" />
                            <circle r={radius} cx="60" cy="60" fill="transparent" stroke="#818cf8" strokeWidth="16" strokeDasharray={`${todoPct * circumference} ${circumference}`} transform="rotate(-90 60 60)" />
                            <circle r={radius} cx="60" cy="60" fill="transparent" stroke="#f59e0b" strokeWidth="16" strokeDasharray={`${ipPct * circumference} ${circumference}`} strokeDashoffset={-(todoPct * circumference)} transform="rotate(-90 60 60)" />
                            <circle r={radius} cx="60" cy="60" fill="transparent" stroke="#22c55e" strokeWidth="16" strokeDasharray={`${donePct * circumference} ${circumference}`} strokeDashoffset={-((todoPct + ipPct) * circumference)} transform="rotate(-90 60 60)" />
                        </svg>
                        <div className="chart-legend">
                            <div className="legend-item"><span className="dot" style={{ background: '#818cf8' }}></span> Todo ({tasks.Todo.length})</div>
                            <div className="legend-item"><span className="dot" style={{ background: '#f59e0b' }}></span> In Progress ({tasks['In Progress'].length})</div>
                            <div className="legend-item"><span className="dot" style={{ background: '#22c55e' }}></span> Done ({tasks.Done.length})</div>
                        </div>
                    </div>
                </div>

                {/* Priority Distribution */}
                <div className="chart-card">
                    <h3 className="chart-title">Priority Breakdown</h3>
                    <div className="bar-chart-container">
                        <div className="bar-row">
                            <span className="bar-label">High</span>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: `${(priorityCounts.h / total) * 100}%`, background: '#ef4444' }}></div>
                            </div>
                            <span className="bar-value">{priorityCounts.h}</span>
                        </div>
                        <div className="bar-row">
                            <span className="bar-label">Medium</span>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: `${(priorityCounts.m / total) * 100}%`, background: '#f59e0b' }}></div>
                            </div>
                            <span className="bar-value">{priorityCounts.m}</span>
                        </div>
                        <div className="bar-row">
                            <span className="bar-label">Low</span>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: `${(priorityCounts.l / total) * 100}%`, background: '#22c55e' }}></div>
                            </div>
                            <span className="bar-value">{priorityCounts.l}</span>
                        </div>
                    </div>
                </div>

                {/* Project Health Score */}
                <div className="chart-card health-score-card">
                    <h3 className="chart-title">Project Health Score</h3>
                    <div className="health-score-value">
                        {stats.completionPercentage >= 80 ? 'Excellent' : stats.completionPercentage >= 40 ? 'On Track' : 'At Risk'}
                    </div>
                    <p className="health-score-desc">
                        Based on completed tasks ({stats.completionPercentage}%) and high-priority pending items.
                    </p>
                </div>
            </div>
        </div>
    );
}
