import { Injectable } from '@nestjs/common';
import { CryptoService } from './services/crypto.service';

@Injectable()
export class AppService {
  constructor(
    private readonly crypto: CryptoService,
  ) {}

   encrypt(payload: string) {
    // 1. generate AES key
    const aesKey = this.crypto.generateAESKey();

    // 2. encrypt payload with AES
    const encryptedPayload =
      this.crypto.encryptAES(payload, aesKey);

    // 3. encrypt AES key with PRIVATE KEY
    const encryptedKey =
      this.crypto.encryptRSAWithPrivateKey(aesKey);

    return {
      successful: true,
      error_code: '',
      data: {
        data1: encryptedKey,
        data2: encryptedPayload,
      },
    };
  }

 decrypt(data1: string, data2: any) {
    // 1. decrypt AES key using PUBLIC KEY
    const aesKey =
      this.crypto.decryptRSAWithPublicKey(data1);

    // 2. decrypt payload
    const payload = this.crypto.decryptAES(
      data2,
      aesKey,
    );

    return {
      successful: true,
      error_code: '',
      data: {
        payload,
      },
    };
  }
}