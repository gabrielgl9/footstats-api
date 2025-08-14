import { FastifyReply, FastifyRequest } from 'fastify';
import { PlayerDizzleInfra } from './infra/player.drizzle';
import { ListAllPlayersUseCase } from './use-cases/list-all-players.usecase';

export class PlayerController {
  private listAllPlayersUseCase: ListAllPlayersUseCase;

  constructor() {
    this.listAllPlayersUseCase = new ListAllPlayersUseCase(
      new PlayerDizzleInfra()
    );
    this.listAllPlayers = this.listAllPlayers.bind(this);
  }

  async listAllPlayers(req: FastifyRequest, res: FastifyReply) {
    try {
      const players = await this.listAllPlayersUseCase.execute();
      return res.status(200).send(players);
    } catch (err: any) {
      return res.status(400).send({ message: err.message });
    }
  }
}
