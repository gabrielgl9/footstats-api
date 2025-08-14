import { PlayerInfraInterface } from '../infra/schema';

export class ListAllPlayersUseCase {
  constructor(private playerInfra: PlayerInfraInterface) {}

  async execute() {
    return this.playerInfra.listAllPlayers();
  }
}
