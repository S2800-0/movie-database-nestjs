import { Test, TestingModule } from '@nestjs/testing';
import { EpisodePersonService } from './episode-person.service';

describe('EpisodePersonService', () => {
  let service: EpisodePersonService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EpisodePersonService],
    }).compile();

    service = module.get<EpisodePersonService>(EpisodePersonService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
