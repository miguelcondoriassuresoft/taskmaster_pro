import { z } from "zod";
import { TASK_STATUS } from "../../../domain/entities/task";

export const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(120, "Title is too long"),
  description: z.string().max(1000, "Description is too long").optional()
});

export const updateTaskSchema = z
  .object({
    title: z.string().min(1, "Title cannot be empty").max(120, "Title is too long").optional(),
    description: z.string().max(1000, "Description is too long").optional(),
    status: z.enum([TASK_STATUS.PENDING, TASK_STATUS.COMPLETED]).optional()
  })
  .refine((input) => Object.keys(input).length > 0, {
    message: "At least one field must be provided"
  });

export const statusQuerySchema = z.object({
  status: z.enum([TASK_STATUS.PENDING, TASK_STATUS.COMPLETED]).optional()
});
