import {
  PipeTransform,
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  transform(value: unknown) {
    return value;
  }
}

export function createZodPipe<T>(schema: ZodSchema<T>): PipeTransform {
  return {
    transform(value: unknown): T {
      const result = schema.safeParse(value);
      if (!result.success) {
        const issues = result.error.issues
          .map((i) => `${i.path.join('.')}: ${i.message}`)
          .join('; ');
        throw new BadRequestException(`Validasyon hatası: ${issues}`);
      }
      return result.data;
    },
  };
}
