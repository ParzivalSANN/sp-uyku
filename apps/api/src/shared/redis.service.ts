import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis | null = null;
  private available = false;
  private readonly logger = new Logger(RedisService.name);

  constructor(private config: ConfigService) {}

  onModuleInit() {
    const url = this.config.get<string>('REDIS_URL') || 'redis://localhost:6379';
    this.client = new Redis(url, {
      maxRetriesPerRequest: 1,
      retryStrategy: () => null, // disable auto-reconnect to avoid spam in dev
      lazyConnect: true,
    });

    this.client
      .connect()
      .then(() => {
        this.available = true;
        this.logger.log('Redis bağlantısı kuruldu.');
      })
      .catch((err) => {
        this.available = false;
        this.logger.warn(`Redis bağlantı hatası (development modunda atlanıyor): ${err.message}`);
      });

    this.client.on('error', (err) => {
      this.available = false;
      this.logger.warn(`Redis hatası: ${err.message}`);
    });
  }

  onModuleDestroy() {
    if (this.client) {
      this.client.disconnect();
    }
  }

  getClient(): Redis | null {
    return this.client;
  }

  private check() {
    if (!this.available || !this.client) {
      throw new Error('Redis bağlantısı aktif değil.');
    }
  }

  async setex(key: string, seconds: number, value: string): Promise<void> {
    this.check();
    await this.client!.setex(key, seconds, value);
  }

  async get(key: string): Promise<string | null> {
    this.check();
    return this.client!.get(key);
  }

  async del(key: string): Promise<void> {
    this.check();
    await this.client!.del(key);
  }

  async incr(key: string): Promise<number> {
    this.check();
    return this.client!.incr(key);
  }
}
