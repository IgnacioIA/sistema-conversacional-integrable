import express from "express";

import chatRoutes from "./interfaces/http/chat/chat.routes.js";

import { errorHandler } from "./middleware/error-handler.middleware.js";

import { requestLogger } from "./middleware/request-logger.middleware.js";

import { logger } from "./shared/logger/logger.js";

import { env } from "./config/env.js";

//Imports------------------------------------------------------------------------------------


logger.info("API iniciada");

const app = express();

app.use(express.json());

app.use(requestLogger);

app.get("/health", (_, res) => {
  res.json({
    status: "ok"
  });
});

app.use("/chat", chatRoutes);

app.use(errorHandler);

app.listen(env.PORT, () => {

  logger.info(`API running on port ${env.PORT}`);

});