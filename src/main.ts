import 'reflect-metadata';
import { BadRequestException, Controller, Get, Module, Query } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

@Controller()
class FixtureController {
  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Get('api/echo')
  echo(@Query('message') message?: string) {
    if (typeof message !== 'string' || !message) throw new BadRequestException('Provide a message.');
    return { message, instance: process.env.FIXTURE_MESSAGE };
  }
}

@Module({ controllers: [FixtureController] })
class FixtureModule {}

const app = await NestFactory.create(FixtureModule);
await app.listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '0.0.0.0');
