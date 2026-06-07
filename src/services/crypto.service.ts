import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';
import * as fs from 'fs';
@Injectable()
export class CryptoService {
    private readonly publicKey: string;
  private readonly privateKey: string;

  constructor() {
    this.publicKey = fs.readFileSync(
      'keys/public.pem',
      'utf8',
    );

    this.privateKey = fs.readFileSync(
      'keys/private.pem',
      'utf8',
    );
  }
   generateAESKey(): Buffer {
    return crypto.randomBytes(32);
  }

 encryptAES(payload: string, key: Buffer) {
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv(
      'aes-256-cbc',
      key,
      iv,
    );

    const encrypted = Buffer.concat([
      cipher.update(payload, 'utf8'),
      cipher.final(),
    ]);

    return {
      iv: iv.toString('base64'),
      data: encrypted.toString('base64'),
    };
  }


  decryptAES(
    data: { iv: string; data: string },
    key: Buffer,
  ) {
    const decipher = crypto.createDecipheriv(
      'aes-256-cbc',
      key,
      Buffer.from(data.iv, 'base64'),
    );

    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(data.data, 'base64')),
      decipher.final(),
    ]);

    return decrypted.toString('utf8');
  }
  
  encryptRSAWithPrivateKey(key: Buffer): string {
    return crypto
      .privateEncrypt(this.privateKey, key)
      .toString('base64');
  }

  decryptRSAWithPublicKey(encrypted: string): Buffer {
    return crypto.publicDecrypt(
      this.publicKey,
      Buffer.from(encrypted, 'base64'),
    );
  }
}