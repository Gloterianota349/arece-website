import { z } from 'npm:zod@3.25.76';
export const questionSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(6000),
  }).strict()).min(1).refine(messages => messages[messages.length - 1].role === 'user', 'Envie uma pergunta.').refine(messages => messages[messages.length - 1].content.length <= 1000, 'Use até 1.000 caracteres.').refine(messages => messages.reduce((sum, message) => sum + message.content.length, 0) <= 100000, 'Inicie uma nova conversa.'),
}).strict();
