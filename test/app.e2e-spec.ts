import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });
it('encrypt then decrypt', async () => {
  const encryptResponse = await request(
    app.getHttpServer(),
  )
    .post('/get-encrypt-data')
    .send({
      payload: 'Hello World',
    });

  expect(encryptResponse.status).toBe(201);

  const decryptResponse = await request(
    app.getHttpServer(),
  )
    .post('/get-decrypt-data')
    .send({
      data1: encryptResponse.body.data.data1,
      data2: encryptResponse.body.data.data2,
    });

  expect(decryptResponse.status).toBe(201);

  expect(
    decryptResponse.body.data.payload,
  ).toBe('Hello World');
});


  afterEach(async () => {
    await app.close();
  });
});
