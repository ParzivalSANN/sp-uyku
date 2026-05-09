import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { FormEngineService } from './form-engine.service';
import { RolesGuard } from '../identity/roles.guard';
import { Roles } from '../identity/roles.decorator';
import { JwtAuthGuard } from '../identity/jwt-auth.guard';

@Controller('form-engine')
@UseGuards(JwtAuthGuard)
export class FormEngineController {
  constructor(private service: FormEngineService) {}

  @Get('questions')
  @Roles('admin')
  @UseGuards(RolesGuard)
  listQuestions() {
    return this.service.listQuestions();
  }

  @Post('questions')
  @Roles('admin')
  @UseGuards(RolesGuard)
  createQuestion(@Body() dto: any) {
    return this.service.createQuestion(dto);
  }

  @Get('templates')
  listTemplates() {
    return this.service.listTemplates();
  }

  @Post('templates')
  @Roles('admin')
  @UseGuards(RolesGuard)
  createTemplate(@Body('type') type: string) {
    return this.service.createTemplate(type);
  }

  @Post('templates/:id/publish')
  @Roles('admin')
  @UseGuards(RolesGuard)
  publishVersion(
    @Param('id') templateId: string,
    @Body() dto: { semver: string; ageVariants: string[]; questionsRef: string[] },
  ) {
    return this.service.publishVersion(templateId, dto);
  }

  @Patch('sessions/:id/draft')
  updateDraft(
    @Param('id') id: string,
    @Body('payload') payload: Record<string, unknown>,
    @Request() req: any,
  ) {
    return this.service.updateDraft(id, payload, req.user.userId);
  }

  @Patch('sessions/:id/preview')
  submitToPreview(@Param('id') id: string, @Request() req: any) {
    return this.service.submitToPreview(id, req.user.userId);
  }
}
