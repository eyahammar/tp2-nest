import { IsArray, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreateCvDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() firstname?: string;
  @IsOptional() @IsNumber() @Min(0) age?: number;
  @IsOptional() @IsString() cin?: string;
  @IsOptional() @IsString() job?: string;
  @IsOptional() @IsString() path?: string;

  @IsOptional() @IsUUID()
  userId?: string; 

  @IsOptional() @IsArray()
  @IsUUID('all', { each: true })
  skillsIds?: string[]; // array of skill ids
}
