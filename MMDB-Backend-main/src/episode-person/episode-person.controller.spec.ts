import { Test, TestingModule } from '@nestjs/testing';
import { EpisodePersonController } from './episode-person.controller';

describe('EpisodePersonController', () => {
  let controller: EpisodePersonController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EpisodePersonController],
    }).compile();

    controller = module.get<EpisodePersonController>(EpisodePersonController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
