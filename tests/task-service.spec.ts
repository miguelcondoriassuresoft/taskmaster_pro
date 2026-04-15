import { TaskService } from "../src/application/use-cases/task-service";
import { Task, TaskStatus } from "../src/domain/entities/task";
import { TaskRepository } from "../src/domain/repositories/task-repository";

class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];
  private sequence = 1;

  async create(input: { title: string; description?: string }): Promise<Task> {
    const task: Task = {
      id: this.sequence++,
      title: input.title,
      description: input.description ?? null,
      status: "pending",
      createdAt: new Date()
    };
    this.tasks.push(task);
    return task;
  }

  async findAll(status?: TaskStatus): Promise<Task[]> {
    return status ? this.tasks.filter((task) => task.status === status) : this.tasks;
  }

  async findById(id: number): Promise<Task | null> {
    return this.tasks.find((task) => task.id === id) ?? null;
  }

  async update(
    id: number,
    input: { title?: string; description?: string; status?: TaskStatus }
  ): Promise<Task> {
    const index = this.tasks.findIndex((task) => task.id === id);
    const current = this.tasks[index];
    const updated: Task = {
      ...current,
      title: input.title ?? current.title,
      description: input.description ?? current.description,
      status: input.status ?? current.status
    };
    this.tasks[index] = updated;
    return updated;
  }

  async delete(id: number): Promise<void> {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
}

describe("TaskService", () => {
  it("filters tasks by status", async () => {
    const repository = new InMemoryTaskRepository();
    const service = new TaskService(repository);

    const t1 = await service.createTask({ title: "Pending task" });
    const t2 = await service.createTask({ title: "Completed task" });
    await service.updateTask(t2.id, { status: "completed" });

    const completed = await service.listTasks("completed");

    expect(completed).toHaveLength(1);
    expect(completed[0].id).toBe(t2.id);
    expect(completed[0].status).toBe("completed");
    expect(completed[0].id).not.toBe(t1.id);
  });
});
