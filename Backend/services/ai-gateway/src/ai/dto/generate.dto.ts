import { IsNumber, IsObject, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class GenerateRequestDto {
  @IsString()
  @MinLength(1)
  prompt!: string;

  @IsOptional()
  @IsString()
  systemInstruction?: string;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @IsString()
  previousInteractionId?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(2)
  temperature?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(65536)
  maxOutputTokens?: number;

  @IsOptional()
  @IsObject()
  responseSchema?: Record<string, unknown>;
}
