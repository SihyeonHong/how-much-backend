import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppService } from './app.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const appService = app.get(AppService);

  await appService.splitImageGrid();

  console.log('이미지 절취 완료');
  await app.close();
}
bootstrap();
