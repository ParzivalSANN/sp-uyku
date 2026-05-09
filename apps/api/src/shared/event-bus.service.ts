import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as PgBossModule from 'pg-boss';

const PgBoss = (PgBossModule as any).default || PgBossModule;

@Injectable()
export class EventBusService implements OnModuleInit {
  private boss: any;
  private readonly logger = new Logger(EventBusService.name);

  constructor(private config: ConfigService) {}

  async onModuleInit() {
    const dbUrl = this.config.get<string>('DATABASE_URL');
    if (!dbUrl) {
      this.logger.warn('DATABASE_URL eksik; pg-boss atlanıyor.');
      return;
    }
    try {
      this.boss = new PgBoss(dbUrl);
      await this.boss.start();
      this.logger.log('pg-boss event bus başlatıldı.');
    } catch (err: any) {
      this.logger.warn(`pg-boss bağlantı hatası (development modunda atlanıyor): ${err.message}`);
      this.boss = null;
    }
  }

  async publish(queue: string, data: unknown): Promise<void> {
    if (!this.boss) {
      this.logger.warn(`pg-boss pasif; event '${queue}' loglandı fakat queue'ya atılmadı.`);
      return;
    }
    await this.boss.send(queue, data);
  }

  async subscribe<T>(
    queue: string,
    handler: (job: any) => Promise<void>,
  ): Promise<void> {
    if (!this.boss) {
      this.logger.warn(`pg-boss pasif; subscribe '${queue}' atlandı.`);
      return;
    }
    await this.boss.work(queue, async (job: any) => {
      await handler(job);
    });
  }
}
