import { z } from 'zod';

export const ListAllPlayersApiSchema = {
  description: 'Get all players',
  tags: ['players'],
  response: {
    200: z.array(
      z.object({
        id: z.number(),
        name: z.string(),
      })
    ),
  },
};
