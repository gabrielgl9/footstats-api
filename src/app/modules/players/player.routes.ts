import { FastifyTypedInstance } from '../../../core/types/fastify-instance';
import { PlayerController } from './player.controller';
import { ListAllPlayersApiSchema } from './player.schema';

export async function playerRoutes(app: FastifyTypedInstance) {
  const controller = new PlayerController();

  app.get(
    '/players',
    { schema: ListAllPlayersApiSchema },
    controller.listAllPlayers
  );
}
