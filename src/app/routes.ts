import { FastifyTypedInstance } from "../core/types/fastify-instance";
import { ListAllUsersSchema } from "../modules/players/dtos/schema";
import { CreateUserSchema } from "../modules/users/dtos/schema";

export async function routes(app: FastifyTypedInstance) {
  app.get("/players", { schema: ListAllUsersSchema }, () => {
    return [
      { id: 1, name: "Player One" },
      { id: 2, name: "Player Two" },
    ];
  });

  app.post("/users", { schema: CreateUserSchema }, async (req, res) => {
    const { name, email, password } = req.body;
    return res.status(201).send();
  });
}
