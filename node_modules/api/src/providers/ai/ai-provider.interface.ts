export interface AIProvider {

  generateResponse(
    context: string
  ): Promise<string>;

}