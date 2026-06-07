import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DecryptRequestDto {
  @ApiProperty({
    example: 'encrypted_aes_key',
  })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({
    example: 'encrypted_payload',
  })
  @IsString()
  @IsNotEmpty()
  data2: string;
}