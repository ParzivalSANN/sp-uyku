import { Module } from '@nestjs/common';
import { AiLayerController } from './ai-layer.controller';
import { AiLayerService } from './ai-layer.service';
import { AiBoundaryGate } from './ai-boundary-gate.service';
import { AiPreCheckService } from './ai-pre-check.service';

@Module({
  controllers: [AiLayerController],
  providers: [AiLayerService, AiBoundaryGate, AiPreCheckService],
  exports: [AiBoundaryGate, AiPreCheckService],
})
export class AiLayerModule {}
