import { AppError } from "../errors/app-error";
import { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from "../../domain/entities/task";
import { TaskRepository } from "../../domain/repositories/task-repository";

export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(input: CreateTaskInput): Promise<Task> {
    return this.taskRepository.create(input);
  }

  async listTasks(status?: TaskStatus): Promise<Task[]> {
    return this.taskRepository.findAll(status);
  }

  async getTaskById(id: number): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new AppError("Task not found", 404);
    }
    return task;
  }

  async updateTask(id: number, input: UpdateTaskInput): Promise<Task> {
    const existingTask = await this.taskRepository.findById(id);
    if (!existingTask) {
      throw new AppError("Task not found", 404);
    }
    return this.taskRepository.update(id, input);
  }

  async deleteTask(id: number): Promise<void> {
    const existingTask = await this.taskRepository.findById(id);
    if (!existingTask) {
      throw new AppError("Task not found", 404);
    }
    await this.taskRepository.delete(id);
  }
}
