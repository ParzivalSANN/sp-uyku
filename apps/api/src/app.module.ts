import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { IdentityModule } from './identity/identity.module';
import { FormEngineModule } from './form-engine/form-engine.module';
import { ServiceRecordModule } from './service-record/service-record.module';
import { CaseModule } from './case/case.module';
import { ReportModule } from './report/report.module';
import { AiLayerModule } from './ai-layer/ai-layer.module';
import { AuditModule } from './audit/audit.module';
import { NotificationModule } from './notification/notification.module';
import { SharedModule } from './shared/shared.module';
import { MascotModule } from './mascot/mascot.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SharedModule,
    IdentityModule,
    FormEngineModule,
    ServiceRecordModule,
    CaseModule,
    ReportModule,
    AiLayerModule,
    AuditModule,
    NotificationModule,
    MascotModule,
  ],
})
export class AppModule {}
