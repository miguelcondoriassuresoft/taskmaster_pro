import { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from "../entities/task";

export interface TaskRepository {
  create(input: CreateTaskInput): Promise<Task>;
  findAll(status?: TaskStatus): Promise<Task[]>;
  findById(id: number): Promise<Task | null>;
  update(id: number, input: UpdateTaskInput): Promise<Task>;
  delete(id: number): Promise<void>;
}
