import {
    BarChart3,
    CheckCircle2,
    TrendingUp,
    AlertTriangle,
} from 'lucide-react';
import type { ProjectStats } from '../types';
import './StatsPanel.css';

interface StatsPanelProps {
    stats: ProjectStats;
}

export default function StatsPanel({ stats }: StatsPanelProps) {
    return (
        <div className="stats-panel">
            <StatCard
                icon={<BarChart3 size={20} />}
                label="Total Tasks"
                value={stats.totalTasks}
                accent="#818cf8"
            />
            <StatCard
                icon={<CheckCircle2 size={20} />}
                label="Completed"
                value={stats.completedTasks}
                accent="#22c55e"
            />
            <StatCard
                icon={<TrendingUp size={20} />}
                label="Completion"
                value={`${stats.completionPercentage}%`}
                accent="#a78bfa"
                progress={stats.completionPercentage}
            />
            <StatCard
                icon={<AlertTriangle size={20} />}
                label="High Priority"
                value={stats.highPriorityCount}
                accent="#ef4444"
            />
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    accent,
    progress,
}: {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    accent: string;
    progress?: number;
}) {
    return (
        <div
            className="stat-card"
            style={{ '--stat-accent': accent } as React.CSSProperties}
        >
            <div className="stat-icon">{icon}</div>
            <div className="stat-info">
                <span className="stat-value">{value}</span>
                <span className="stat-label">{label}</span>
            </div>
            {progress !== undefined && (
                <div className="stat-progress-bar">
                    <div
                        className="stat-progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}
        </div>
    );
}
