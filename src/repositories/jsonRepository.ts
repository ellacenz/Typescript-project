import { Repository } from "./repository";
import { promises as fs } from "fs";
import { Result } from '../models/tasks';

export class JsonRepository<T extends { id: string }, K extends Partial<T>> implements Repository<T, K> {
    private filePath: string;

    constructor(filePath: string) {
        this.filePath = filePath;
    }

    private async readAll(): Promise<T[]> {
        try {
            const data = await fs.readFile(this.filePath, "utf-8");
            return JSON.parse(data) as T[];
        } catch (err: any) {
            if (err?.code === "ENOENT") return [];
            throw err;
        }
    }

    private async writeAll(items: T[]): Promise<void> {
        await fs.writeFile(this.filePath, JSON.stringify(items, null, 2), "utf-8");
    }

    async getAll(): Promise<T[]> {
        return this.readAll();
    }

    async create(item: K): Promise<T> {
        const items = await this.readAll();
        const newItem = {
            // merge provided fields and ensure an id exists
            ...(item as object),
            id: (item as any).id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        } as T;
        items.push(newItem);
        await this.writeAll(items);
        return newItem;
    }

    async update(id: string, updates: Partial<T>): Promise<T | null> {
        const items = await this.readAll();
        const idx = items.findIndex(i => i.id === id);
        if (idx === -1) return null;
        const updated = { ...items[idx], ...updates } as T;
        items[idx] = updated;
        await this.writeAll(items);
        return updated;
    }

    async delete(id: string): Promise<Result<boolean>> {
        const items = await this.readAll();
        const filtered = items.filter(i => i.id !== id);

        if (filtered.length === items.length) {
            return {
                success: false,
                error: `Item with id '${id}' not found`
            };
        }

        await this.writeAll(filtered);

        return {
            success: true,
            data: true
        };
    }

}