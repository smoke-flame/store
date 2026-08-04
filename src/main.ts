import { addAliases } from 'module-alias';
import { join } from 'path';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';

addAliases({
  '@common': __dirname + '/common',
  '@modules': __dirname + '/modules',
  '@libs': __dirname + '/libs',
});

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, '..', 'public'));
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}

bootstrap();
