import { encryptPassword } from '../../../../core/utils/crypt-password';
import { CreateUserInput } from '../user.schema';
import { UserInfraInterface } from '../infra/schema';

export class RegisterUserUseCase {
  constructor(private userInfra: UserInfraInterface) {}

  async execute({ name, email, password }: CreateUserInput) {
    const existingUser = await this.userInfra.findUserByEmail(email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await encryptPassword(password);
    return this.userInfra.createUser({
      name,
      email,
      password: hashedPassword,
    });
  }
}
