import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
async function bootstrap() {

  const app = await NestFactory.create(AppModule);
   const config = new DocumentBuilder()
    .setTitle('Hybrid Encryption API')
    .setDescription('API Documentation')
    .setVersion('1.0.0')
    .addTag('Encryption')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api-docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
