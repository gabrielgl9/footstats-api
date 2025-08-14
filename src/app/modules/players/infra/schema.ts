import { InferSelectModel } from 'drizzle-orm';

export type Player = InferSelectModel<typeof players>;

export interface PlayerInfraInterface {
  listAllPlayers(): Promise<Player[]>;
}
