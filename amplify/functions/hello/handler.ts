import type { Schema } from "../../data/resource"
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";



const client = new BedrockRuntimeClient();

export const handler: Schema["sayHello"]["functionHandler"] = async (event) => {
  const { name } = event.arguments


  const promptTemplate = `You are a helpful assistant. Say hello to ${name}.`;


  const command = new InvokeModelCommand({
    modelId: process.env.MODEL_ID!,
    body: JSON.stringify({
      messages: [
        {
          role: "system",
          content: [
            {
              type: "text",
              text: "You are a helpful assistant.",
            },
          ],
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: promptTemplate,
            },
          ],
        },
      ],
      max_tokens: 1000,
      temperature: 0.5,
    }),
    contentType: "application/json",
  });

  const response = await client.send(command);
  const jsonString = new TextDecoder().decode(response.body);
  const parsedResponse = JSON.parse(jsonString);

  return parsedResponse.choices[0].message.content;
}
