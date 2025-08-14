import { z } from 'zod';

export const createUserZodSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(6),
});

export type CreateUserInput = z.infer<typeof createUserZodSchema>;

export const CreateUserApiSchema = {
  description: 'Create a new user',
  tags: ['users'],
  body: createUserZodSchema,
  response: {
    201: z.null().describe('User created successfully'),
  },
};
