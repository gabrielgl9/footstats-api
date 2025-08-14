import { db } from '../../../../db';
import { PlayerInfraInterface } from './schema';

export class PlayerDizzleInfra implements PlayerInfraInterface {
  async listAllPlayers() {
    return await db.select().from(players);
  }
}
