import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../../../application/errors/app-error";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
): Response => {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Validation error",
      errors: error.flatten()
    });
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      message: error.message,
      details: error.details
    });
  }

  return response.status(500).json({
    message: "Internal server error"
  });
};
