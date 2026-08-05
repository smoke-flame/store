import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { Observable, map } from "rxjs";
import { ZodType } from "zod";

export class ZodResponseInterceptor<T> implements NestInterceptor {
  constructor(private readonly schema: ZodType<T>) {}

  intercept(_context: ExecutionContext, next: CallHandler): Observable<T> {
    return next.handle().pipe(map((data: unknown) => this.schema.parse(data)));
  }
}
