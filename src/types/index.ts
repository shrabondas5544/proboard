export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Project {
    id: string;
    name: string;
    description: string;
}

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    assigneeId?: string;
    startDate: string;
    dueDate: string;
    createdAt: string;
    subtasks?: { id: string; text: string; completed: boolean }[];
}

export interface ProjectStats {
    totalTasks: number;
    completedTasks: number;
    completionPercentage: number;
    highPriorityCount: number;
}
