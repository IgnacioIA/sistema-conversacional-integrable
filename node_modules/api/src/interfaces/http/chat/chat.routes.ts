import { Router } from "express";

import { ChatController } from "./chat.controller.js";

import { asyncHandler } from "../../../shared/helpers/async-handler.js";

const router = Router();

const chatController = new ChatController();

router.post(
  "/message",
  asyncHandler(
    chatController.sendMessage.bind(chatController)
  )
);

export default router;