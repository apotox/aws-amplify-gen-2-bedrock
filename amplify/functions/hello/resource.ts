import { defineFunction } from '@aws-amplify/backend';

export const MODEL_ID = 'openai.gpt-oss-120b-1:0'

export const sayHello = defineFunction({
  name: 'hello',
  entry: './handler.ts',
  timeoutSeconds: 10,
  memoryMB: 256,
  environment: {
    MODEL_ID,
  },
  logging: {
    format: 'json',
  }
});


