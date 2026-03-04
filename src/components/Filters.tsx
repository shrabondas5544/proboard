import { Search, Filter } from 'lucide-react';
import type { TaskStatus, TaskPriority } from '../types';
import './Filters.css';

interface FiltersProps {
    searchQuery: string;
    onSearchChange: (q: string) => void;
    filterPriority: TaskPriority | 'All';
    onPriorityChange: (p: TaskPriority | 'All') => void;
    filterStatus: TaskStatus | 'All';
    onStatusChange: (s: TaskStatus | 'All') => void;
}

const priorities: (TaskPriority | 'All')[] = ['All', 'High', 'Medium', 'Low'];
const statuses: (TaskStatus | 'All')[] = ['All', 'Todo', 'In Progress', 'Done'];

export default function Filters({
    searchQuery,
    onSearchChange,
    filterPriority,
    onPriorityChange,
    filterStatus,
    onStatusChange,
}: FiltersProps) {
    return (
        <div className="filters-panel">
            <div className="search-box">
                <Search size={16} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="filter-group">
                <Filter size={14} className="filter-icon" />
                <div className="filter-chips">
                    {priorities.map((p) => (
                        <button
                            key={p}
                            className={`chip ${filterPriority === p ? 'active' : ''} ${p !== 'All' ? `chip-${p.toLowerCase()}` : ''
                                }`}
                            onClick={() => onPriorityChange(p)}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-chips">
                    {statuses.map((s) => (
                        <button
                            key={s}
                            className={`chip ${filterStatus === s ? 'active' : ''}`}
                            onClick={() => onStatusChange(s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
