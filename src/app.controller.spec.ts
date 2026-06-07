import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CryptoService } from './services/crypto.service';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [AppController],
        providers: [
          AppService,
          {
            provide: CryptoService,
            useValue: {
              generateAESKey: jest.fn(),
              encryptAES: jest.fn(),
              decryptAES: jest.fn(),
              encryptRSAWithPrivateKey: jest.fn(),
              decryptRSAWithPublicKey: jest.fn(),
            },
          },
        ],
      }).compile();

    controller = module.get<AppController>(
      AppController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});