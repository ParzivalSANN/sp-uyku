import { Module } from '@nestjs/common';
import { ServiceRecordController } from './service-record.controller';
import { ServiceRecordService } from './service-record.service';
import { FormEngineModule } from '../form-engine/form-engine.module';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [FormEngineModule, IdentityModule],
  controllers: [ServiceRecordController],
  providers: [ServiceRecordService],
})
export class ServiceRecordModule {}
