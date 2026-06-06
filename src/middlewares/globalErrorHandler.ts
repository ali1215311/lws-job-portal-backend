import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import { config } from "../config";
import { AppError } from "../errors/AppError";
import { sendResponse } from "../utils/sendResponse";

type PostgresError = {
  code?: string;
  constraint?: string;
  detail?: string;
};

const isDevelopment = config.nodeEnv === "development";

export const globalErrorHandler: ErrorRequestHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof AppError) {
    return sendResponse(res, error.statusCode, {
      success: false,
      message: error.message,
      errors: error.errors ? error.errors : undefined,
    });
  }

  const postgressError = error as PostgresError;

  if (
    postgressError.code === "23505" &&
    postgressError.constraint === "users_email_key"
  ) {
    return sendResponse(res, 409, {
      success: false,
      message: "User already exists with this email",
      errors: isDevelopment
        ? {
            detail: postgressError.detail,
            constraint: postgressError.constraint,
          }
        : undefined,
    });
  }

  return sendResponse(res, 500, {
    success: false,
    message:
      error instanceof Error && isDevelopment
        ? error.message
        : "Something went wrong",
    errors:
      error instanceof Error && isDevelopment
        ? { stack: error.stack, error: error }
        : "Internal Server Error",
  });
};
