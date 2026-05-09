import { Module } from '@nestjs/common';
import { FormEngineController } from './form-engine.controller';
import { FormEngineService } from './form-engine.service';
import { SnapshotController } from './snapshot.controller';
import { SnapshotService } from './snapshot.service';
import { AuditModule } from '../audit/audit.module';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [AuditModule, IdentityModule],
  controllers: [FormEngineController, SnapshotController],
  providers: [FormEngineService, SnapshotService],
  exports: [FormEngineService, SnapshotService],
})
export class FormEngineModule {}
