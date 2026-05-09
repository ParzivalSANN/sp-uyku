import { Controller, Post, Body } from '@nestjs/common';
import { MascotService } from './mascot.service';

@Controller('mascot')
export class MascotController {
  constructor(private readonly mascotService: MascotService) {}

  @Post('chat')
  chat(@Body() body: any) {
    return this.mascotService.respond(body.message ?? '', body.history ?? []);
  }
}
