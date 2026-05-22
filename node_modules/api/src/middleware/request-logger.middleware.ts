import { NextFunction, Request, Response } from "express";

import { v4 as uuid } from "uuid";

import { logger } from "../shared/logger/logger.js";

export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
) {

  const requestId = uuid();

  const start = Date.now();

  req.requestId = requestId;

  logger.info({
    requestId,
    method: req.method,
    url: req.originalUrl,
    event: "request_started"
  });

  res.on("finish", () => {

    const duration = Date.now() - start;

    logger.info({
      requestId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration,
      event: "request_completed"
    });

  });

  next();

}