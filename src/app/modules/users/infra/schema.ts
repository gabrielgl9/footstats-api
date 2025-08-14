import { users } from '../../../../db/schema';
import { CreateUserInput } from '../user.schema';
import { InferSelectModel } from 'drizzle-orm';

export type User = InferSelectModel<typeof users>;

export interface UserInfraInterface {
  findUserByEmail(email: string): Promise<User | null>;
  createUser(user: CreateUserInput): Promise<User>;
}
