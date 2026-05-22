import { NextFunction, Request, Response } from "express";

import { AppError } from "../shared/errors/app-error.js";
import { logger } from "../shared/logger/logger.js";

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  _: NextFunction
) {

  logger.error({
    error: error.message,
    stack: error.stack,
    method: req.method,
    url: req.originalUrl,
    module: "error-handler"
  });

  if (error instanceof AppError) {

    return res.status(error.statusCode).json({
      error: error.message
    });

  }

  return res.status(500).json({
    error: "Internal Server Error"
  });

}