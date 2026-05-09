import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { RedisService } from './redis.service';
import { EventBusService } from './event-bus.service';

@Global()
@Module({
  providers: [PrismaService, RedisService, EventBusService],
  exports: [PrismaService, RedisService, EventBusService],
})
export class SharedModule {}
