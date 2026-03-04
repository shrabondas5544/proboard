import { useState } from 'react';
import { Plus } from 'lucide-react';
import Sidebar from './components/Sidebar';
import TaskBoard from './components/TaskBoard';
import Filters from './components/Filters';
import StatsPanel from './components/StatsPanel';
import ProjectFormModal from './components/ProjectFormModal';
import TaskFormModal from './components/TaskFormModal';
import RoadmapView from './components/RoadmapView';
import DashboardView from './components/DashboardView';
import { useProjectData } from './hooks/useProjectData';
import './App.css';

type ViewMode = 'board' | 'roadmap' | 'dashboard';

function App() {
  const {
    projects,
    selectedProject,
    selectedProjectId,
    setSelectedProjectId,
    filterPriority,
    setFilterPriority,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
    groupedTasks,
    statistics,
    updateTaskStatus,
    addTask,
    addProject,
    deleteTask,
  } = useProjectData();

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewMode>('board');

  return (
    <div className="app-layout">
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onAddProject={() => setIsProjectModalOpen(true)}
      />

      <main className="main-content">
        {selectedProject ? (
          <>
            <header className="content-header">
              <div className="content-header-info">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h2 className="project-heading">{selectedProject.name}</h2>
                  <div className="view-tabs">
                    <button className={`tab-btn ${currentView === 'board' ? 'active' : ''}`} onClick={() => setCurrentView('board')}>Board</button>
                    <button className={`tab-btn ${currentView === 'roadmap' ? 'active' : ''}`} onClick={() => setCurrentView('roadmap')}>Roadmap</button>
                    <button className={`tab-btn ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>Dashboard</button>
                  </div>
                </div>
                <p className="project-description">
                  {selectedProject.description}
                </p>
              </div>
              <button
                className="btn btn-primary add-task-btn"
                onClick={() => setIsTaskModalOpen(true)}
              >
                <Plus size={16} />
                New Task
              </button>
            </header>

            {currentView === 'board' && (
              <>
                <StatsPanel stats={statistics} />
                <Filters
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  filterPriority={filterPriority}
                  onPriorityChange={setFilterPriority}
                  filterStatus={filterStatus}
                  onStatusChange={setFilterStatus}
                />
                <TaskBoard
                  groupedTasks={groupedTasks}
                  onStatusChange={updateTaskStatus}
                  onDeleteTask={deleteTask}
                />
              </>
            )}

            {currentView === 'roadmap' && (
              <RoadmapView tasks={groupedTasks} />
            )}

            {currentView === 'dashboard' && (
              <DashboardView tasks={groupedTasks} stats={statistics} />
            )}
          </>
        ) : (
          <div className="empty-state">
            <p>Select a project from the sidebar to get started.</p>
            <button
              className="btn btn-primary"
              style={{ marginTop: '16px' }}
              onClick={() => setIsProjectModalOpen(true)}
            >
              <Plus size={16} /> Create Project
            </button>
          </div>
        )}
      </main>

      <ProjectFormModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onSubmit={addProject}
      />

      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSubmit={(task) => {
          if (selectedProjectId) {
            addTask(task, selectedProjectId);
          }
        }}
      />
    </div>
  );
}

export default App;
