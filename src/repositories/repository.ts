import { Result, TaskInput } from '../models/tasks';

export interface Repository<Task, TaskInput> {
    getAll(): Promise<Task[]>;
    create(item: TaskInput): Promise<Task>;
    update(id: string, updates: Partial<Task>): Promise<Task | null>;
    delete(id: string): Promise<Result<boolean>>;
}