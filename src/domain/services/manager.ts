import { PlayerService } from '../capabilities/player-service';
import { Player } from '../models/player';
import { Logger } from '../types/logger';

export class PlayerServiceImpl implements PlayerService {
  constructor(private readonly logger: Logger) {}

  async getPlayer(id: string): Promise<Player> {
    this.logger.info(`Getting player with id: ${id}`);
    // MOCK DATA
    return { id: 'uuid', name: 'name' };
  }

  async createPlayer(name: string): Promise<Player> {
    this.logger.info(`Creating player with name: ${name}`);
    // MOCK DATA
    return { id: 'uuid', name: 'name' };
  }

  async deletePlayer(id: string): Promise<void> {
    this.logger.info(`Deleting player with id: ${id}`);
  }
}
