import cors from "cors";
import express from "express";
import { TaskService } from "./application/use-cases/task-service";
import { PrismaTaskRepository } from "./infrastructure/repositories/prisma-task-repository";
import { errorHandler } from "./presentation/http/middlewares/error-handler";
import { buildTaskRoutes } from "./presentation/http/routes/task-routes";

export const createApp = () => {
  const app = express();
  const taskRepository = new PrismaTaskRepository();
  const taskService = new TaskService(taskRepository);

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
  });

  app.use("/api/tasks", buildTaskRoutes(taskService));
  app.use(errorHandler);

  return app;
};
