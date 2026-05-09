import { Controller, Post, Param, Request, UseGuards } from '@nestjs/common';
import { SnapshotService } from './snapshot.service';
import { JwtAuthGuard } from '../identity/jwt-auth.guard';

@Controller('form-engine')
@UseGuards(JwtAuthGuard)
export class SnapshotController {
  constructor(private snapshotService: SnapshotService) {}

  @Post('sessions/:id/submit')
  submitAndLock(@Param('id') id: string, @Request() req: any) {
    return this.snapshotService.submitAndLock(id, req.user.userId);
  }

  @Post('snapshots/:id/verify')
  verifyIntegrity(@Param('id') id: string) {
    return this.snapshotService.verifyIntegrity(id);
  }
}
