import { Task as PrismaTask } from "@prisma/client";
import { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from "../../domain/entities/task";
import { TaskRepository } from "../../domain/repositories/task-repository";
import { prisma } from "../database/prisma-client";

const toDomainTask = (task: PrismaTask): Task => ({
  id: task.id,
  title: task.title,
  description: task.description,
  status: task.status as TaskStatus,
  createdAt: task.createdAt
});

export class PrismaTaskRepository implements TaskRepository {
  async create(input: CreateTaskInput): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        title: input.title,
        description: input.description ?? null
      }
    });
    return toDomainTask(task);
  }

  async findAll(status?: TaskStatus): Promise<Task[]> {
    const tasks = await prisma.task.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" }
    });
    return tasks.map(toDomainTask);
  }

  async findById(id: number): Promise<Task | null> {
    const task = await prisma.task.findUnique({ where: { id } });
    return task ? toDomainTask(task) : null;
  }

  async update(id: number, input: UpdateTaskInput): Promise<Task> {
    const task = await prisma.task.update({
      where: { id },
      data: {
        title: input.title,
        description: input.description,
        status: input.status
      }
    });
    return toDomainTask(task);
  }

  async delete(id: number): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }
}
