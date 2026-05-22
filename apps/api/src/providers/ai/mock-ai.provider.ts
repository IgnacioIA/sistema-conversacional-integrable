import { AIProvider }
from "./ai-provider.interface.js";

export class MockAIProvider
implements AIProvider {

  async generateResponse(
    context: string
  ): Promise<string> {

    return `Respuesta mock basada en contexto:\n${context}`;

  }

}