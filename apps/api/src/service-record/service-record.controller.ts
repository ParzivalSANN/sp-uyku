import { Controller, Post, Get, Body, Param, Request, UseGuards } from '@nestjs/common';
import { ServiceRecordService } from './service-record.service';
import { FormEngineService } from '../form-engine/form-engine.service';
import { JwtAuthGuard } from '../identity/jwt-auth.guard';

@Controller('service-records')
@UseGuards(JwtAuthGuard)
export class ServiceRecordController {
  constructor(
    private serviceRecordService: ServiceRecordService,
    private formEngineService: FormEngineService,
  ) {}

  @Post()
  async create(
    @Body('childId') childId: string,
    @Body('serviceType') serviceType: string,
    @Body('templateVersionId') templateVersionId: string,
    @Request() req: any,
  ) {
    const record = await this.serviceRecordService.create(childId, serviceType);
    // Derive birthDate from child to create form session
    // In real usage fetch child from DB with parent check
    const birthDate = new Date('2023-01-01'); // placeholder
    const session = await this.formEngineService.createFormSession(
      record.id,
      templateVersionId,
      birthDate,
    );
    return { record, session };
  }

  @Get()
  list(@Request() req: any) {
    return this.serviceRecordService.listByParent(req.user.userId);
  }
}
