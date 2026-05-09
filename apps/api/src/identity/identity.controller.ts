import { Controller, Post, Get, Body, HttpCode, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { IdentityService } from './identity.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { createZodPipe } from '../shared/pipes/zod-validation.pipe';
import {
  RegisterSchema,
  LoginSchema,
  OtpRequestSchema,
  OtpVerifySchema,
} from '@sp-uyku/shared-types';

@Controller('identity')
export class IdentityController {
  constructor(private service: IdentityService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  register(@Body(createZodPipe(RegisterSchema)) dto: any) {
    return this.service.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body(createZodPipe(LoginSchema)) dto: any) {
    return this.service.login(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@Req() req: any) {
    return this.service.me(req.user.sub);
  }

  @Post('otp/request')
  @HttpCode(HttpStatus.OK)
  requestOtp(@Body(createZodPipe(OtpRequestSchema)) dto: any) {
    return this.service.requestMagicLink(dto);
  }

  @Post('otp/verify')
  @HttpCode(HttpStatus.OK)
  verifyOtp(@Body(createZodPipe(OtpVerifySchema)) dto: any) {
    return this.service.verifyMagicLink(dto);
  }
}
