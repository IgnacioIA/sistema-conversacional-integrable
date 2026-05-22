import { Request, Response }
from "express";

import { ChatService }
from "./chat.service.js";

export class ChatController {

  private chatService =
    new ChatService();

  async sendMessage(
    req: Request,
    res: Response
  ) {

    const response =
      await this.chatService
        .sendMessage(req.body);

    return res.json(response);

  }

}