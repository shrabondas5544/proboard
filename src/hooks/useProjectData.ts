import { useState, useEffect, useMemo } from 'react';
import type { Project, Task, TaskStatus, TaskPriority, ProjectStats } from '../types';
import initialProjects from '../data/projects.json';
import initialTasks from '../data/tasks.json';

const STORAGE_KEY_TASKS = 'pm-dashboard-tasks';
const STORAGE_KEY_PROJECTS = 'pm-dashboard-projects';

export function useProjectData() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const [filterPriority, setFilterPriority] = useState<TaskPriority | 'All'>('All');
    const [filterStatus, setFilterStatus] = useState<TaskStatus | 'All'>('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Load data: LocalStorage first, then JSON fallback
    useEffect(() => {
        const storedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS);
        const storedTasks = localStorage.getItem(STORAGE_KEY_TASKS);

        const loadedProjects: Project[] = storedProjects
            ? JSON.parse(storedProjects)
            : initialProjects;

        const loadedTasks: Task[] = storedTasks
            ? JSON.parse(storedTasks)
            : initialTasks;

        setProjects(loadedProjects);
        setTasks(loadedTasks);

        if (loadedProjects.length > 0) {
            setSelectedProjectId(loadedProjects[0].id);
        }
    }, []);

    // Persist to LocalStorage
    useEffect(() => {
        if (projects.length > 0) {
            localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
        }
    }, [projects]);

    useEffect(() => {
        if (tasks.length > 0) {
            localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
        }
    }, [tasks]);

    // Tasks for the selected project
    const projectTasks = useMemo(() => {
        if (!selectedProjectId) return [];
        return tasks.filter((t) => t.projectId === selectedProjectId);
    }, [tasks, selectedProjectId]);

    // Filtered tasks (derived)
    const filteredTasks = useMemo(() => {
        return projectTasks.filter((task) => {
            const matchesPriority =
                filterPriority === 'All' || task.priority === filterPriority;
            const matchesStatus =
                filterStatus === 'All' || task.status === filterStatus;
            const matchesSearch =
                searchQuery === '' ||
                task.title.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesPriority && matchesStatus && matchesSearch;
        });
    }, [projectTasks, filterPriority, filterStatus, searchQuery]);

    // Grouped tasks by status (derived)
    const groupedTasks = useMemo(() => {
        const groups: Record<TaskStatus, Task[]> = {
            Todo: [],
            'In Progress': [],
            Done: [],
        };
        filteredTasks.forEach((task) => {
            groups[task.status].push(task);
        });
        return groups;
    }, [filteredTasks]);

    // Statistics (derived — never stored)
    const statistics: ProjectStats = useMemo(() => {
        const total = projectTasks.length;
        const completed = projectTasks.filter((t) => t.status === 'Done').length;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        const highPriority = projectTasks.filter(
            (t) => t.priority === 'High'
        ).length;
        return {
            totalTasks: total,
            completedTasks: completed,
            completionPercentage: percentage,
            highPriorityCount: highPriority,
        };
    }, [projectTasks]);

    // Update task status
    const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
        );
    };

    // Add new task
    const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'projectId'>, projectId: string) => {
        const newTask: Task = {
            ...task,
            projectId,
            id: `task-${Date.now()}`,
            createdAt: new Date().toISOString(),
        };
        setTasks((prev) => [...prev, newTask]);
    };

    // Delete task
    const deleteTask = (taskId: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
    };

    // Add new project
    const addProject = (project: Omit<Project, 'id'>) => {
        const newProject: Project = {
            ...project,
            id: `proj-${Date.now()}`,
        };
        setProjects((prev) => [...prev, newProject]);
        setSelectedProjectId(newProject.id);
    };

    // Selected project object
    const selectedProject = useMemo(
        () => projects.find((p) => p.id === selectedProjectId) ?? null,
        [projects, selectedProjectId]
    );

    return {
        projects,
        tasks,
        selectedProject,
        selectedProjectId,
        setSelectedProjectId,
        filterPriority,
        setFilterPriority,
        filterStatus,
        setFilterStatus,
        searchQuery,
        setSearchQuery,
        filteredTasks,
        groupedTasks,
        statistics,
        updateTaskStatus,
        addTask,
        deleteTask,
        addProject,
    };
}
