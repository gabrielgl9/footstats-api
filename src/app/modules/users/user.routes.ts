import { FastifyTypedInstance } from '../../../core/types/fastify-instance';
import { UserController } from './user.controller';
import { CreateUserApiSchema } from './user.schema';

export async function userRoutes(app: FastifyTypedInstance) {
  const controller = new UserController();

  app.post('/users', { schema: CreateUserApiSchema }, controller.register);
}
