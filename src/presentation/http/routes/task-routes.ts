import { Router } from "express";
import { AppError } from "../../../application/errors/app-error";
import { TaskService } from "../../../application/use-cases/task-service";
import {
  createTaskSchema,
  statusQuerySchema,
  updateTaskSchema
} from "../validators/task-schemas";

export const buildTaskRoutes = (taskService: TaskService): Router => {
  const router = Router();
  const parseId = (value: string): number => {
    const id = Number(value);
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid task id", 400);
    }
    return id;
  };

  router.post("/", async (request, response, next) => {
    try {
      const payload = createTaskSchema.parse(request.body);
      const task = await taskService.createTask(payload);
      response.status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  router.get("/", async (request, response, next) => {
    try {
      const { status } = statusQuerySchema.parse(request.query);
      const tasks = await taskService.listTasks(status);
      response.status(200).json(tasks);
    } catch (error) {
      next(error);
    }
  });

  router.get("/:id", async (request, response, next) => {
    try {
      const id = parseId(request.params.id);
      const task = await taskService.getTaskById(id);
      response.status(200).json(task);
    } catch (error) {
      next(error);
    }
  });

  router.put("/:id", async (request, response, next) => {
    try {
      const id = parseId(request.params.id);
      const payload = updateTaskSchema.parse(request.body);
      const task = await taskService.updateTask(id, payload);
      response.status(200).json(task);
    } catch (error) {
      next(error);
    }
  });

  router.delete("/:id", async (request, response, next) => {
    try {
      const id = parseId(request.params.id);
      await taskService.deleteTask(id);
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  return router;
};
