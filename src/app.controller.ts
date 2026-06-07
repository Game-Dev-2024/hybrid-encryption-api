import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import {
  ApiBody,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { AppService } from './app.service';

import { EncryptRequestDto } from './dto/encrypt-request.dto';
import { DecryptRequestDto } from './dto/decrypt-request.dto';

@ApiTags('Hybrid Encryption')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
  ) {}

  @Post('get-encrypt-data')
  @ApiOperation({
    summary: 'Encrypt payload',
  })
  @ApiBody({
    type: EncryptRequestDto,
  })
  encrypt(
    @Body() dto: EncryptRequestDto,
  ) {
    return this.appService.encrypt(
      dto.payload,
    );
  }

  @Post('get-decrypt-data')
  @ApiOperation({
    summary: 'Decrypt payload',
  })
  @ApiBody({
    type: DecryptRequestDto,
  })
  decrypt(
    @Body() dto: DecryptRequestDto,
  ) {
    return this.appService.decrypt(
      dto.data1,
      dto.data2,
    );
  }
}