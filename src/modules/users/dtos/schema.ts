import { z } from "zod";

export const CreateUserSchema = {
  description: "Create a new user",
  tags: ["users"],
  body: z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(6),
  }),
  response: {
    201: z.null().describe("User created successfully"),
  },
};
