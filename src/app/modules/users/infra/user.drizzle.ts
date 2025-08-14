import { eq } from 'drizzle-orm';
import { db } from '../../../../db';
import { authProviders, users } from '../../../../db/schema';
import { UserInfraInterface } from './schema';
import { CreateUserInput } from '../user.schema';

export class UserDrizzleInfra implements UserInfraInterface {
  async findUserByEmail(email: string) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user ?? null;
  }

  async createUser({ name, email, password }: CreateUserInput) {
    const [user] = await db
      .insert(users)
      .values({
        name,
        email,
      })
      .returning();

    await db.insert(authProviders).values({
      userId: user.id,
      provider: 'local',
      password: password,
      providerId: email,
    });

    return user;
  }
}
