import { Test, TestingModule } from '@nestjs/testing';
import { TripOrchestratorController } from './trip-orchestrator.controller';
import { TripOrchestratorService } from './trip-orchestrator.service';

describe('TripOrchestratorController', () => {
  let tripOrchestratorController: TripOrchestratorController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TripOrchestratorController],
      providers: [TripOrchestratorService],
    }).compile();

    tripOrchestratorController = app.get<TripOrchestratorController>(TripOrchestratorController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(tripOrchestratorController.getHello()).toBe('Hello World!');
    });
  });
});
