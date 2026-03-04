import { FolderKanban, Plus } from 'lucide-react';
import type { Project } from '../types';
import './Sidebar.css';

interface SidebarProps {
    projects: Project[];
    selectedProjectId: string | null;
    onSelectProject: (id: string) => void;
    onAddProject: () => void;
}

export default function Sidebar({
    projects,
    selectedProjectId,
    onSelectProject,
    onAddProject,
}: SidebarProps) {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <FolderKanban size={28} />
                <h1 className="sidebar-title">ProBoard</h1>
            </div>
            <p className="sidebar-subtitle">Project Management</p>

            <nav className="sidebar-nav">
                <div className="sidebar-section-header">
                    <span className="sidebar-label">PROJECTS</span>
                    <button className="add-btn" onClick={onAddProject} aria-label="Add project">
                        <Plus size={14} />
                    </button>
                </div>
                <ul className="project-list">
                    {projects.map((project) => (
                        <li
                            key={project.id}
                            className={`project-item ${selectedProjectId === project.id ? 'active' : ''
                                }`}
                            onClick={() => onSelectProject(project.id)}
                        >
                            <span className="project-dot" />
                            <div className="project-info">
                                <span className="project-name">{project.name}</span>
                                <span className="project-desc">{project.description}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
