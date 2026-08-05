import { UseInterceptors } from "@nestjs/common";
import { ZodType } from "zod";
import { ZodResponseInterceptor } from "./zod-response.interceptor";

export function ZodResponse<T>(schema: ZodType<T>) {
  return UseInterceptors(new ZodResponseInterceptor(schema));
}
