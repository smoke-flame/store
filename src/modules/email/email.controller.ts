import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailDto, EmailSchema } from './email.schema';
import { ZodValidationPipe } from '@common/pipes/zod-validation.pipe';
import { RoleGuard } from '@common/guards/role.guard';

@Controller('api/email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Get()
  getEmail() {
    return this.emailService.getEmail();
  }

  @Post()
  @UseGuards(RoleGuard)
  createEmail(@Body(new ZodValidationPipe(EmailSchema)) body: EmailDto) {
    return this.emailService.createEmail(body);
  }

  @Put()
  updateEmail(@Body(new ZodValidationPipe(EmailSchema)) body: EmailDto) {
    return this.emailService.updateEmail(body.text);
  }
}
