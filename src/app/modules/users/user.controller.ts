import { FastifyRequest, FastifyReply } from 'fastify';
import { RegisterUserUseCase } from './usecases/register-user.usecase';
import { CreateUserInput } from './user.schema';
import { UserDrizzleInfra } from './infra/user.drizzle';

export class UserController {
  private registerUseCase: RegisterUserUseCase;

  constructor() {
    this.registerUseCase = new RegisterUserUseCase(new UserDrizzleInfra());
    this.register = this.register.bind(this);
  }

  async register(
    req: FastifyRequest<{ Body: CreateUserInput }>,
    res: FastifyReply
  ) {
    try {
      const user = await this.registerUseCase.execute(req.body);
      return res.status(201).send(user);
    } catch (err: any) {
      return res.status(400).send({ message: err.message });
    }
  }
}
