export interface Task {
    id: string;
    title: string;
    completed: boolean;
    description?: string;
    createdAt: string;
    updatedAt?: string;
    priority?: 'low' | 'medium' | 'high';
}

export type TaskInput = Omit<Task, "id" | "createdAt">;
export type TaskUpdate = Partial<Omit<Task, "id" | "updatedAt">>;
export type Result<T> = { success: true; data: T } | { success: false; error: string };
