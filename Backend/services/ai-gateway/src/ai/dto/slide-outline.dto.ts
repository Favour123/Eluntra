import { IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateSlideOutlineDto {
  @IsString()
  @MinLength(3)
  topic!: string;

  @IsOptional()
  @IsInt()
  @Min(3)
  @Max(40)
  slideCount?: number;

  @IsOptional()
  @IsString()
  audience?: string;

  @IsOptional()
  @IsString()
  tone?: string;

  @IsOptional()
  @IsString()
  brandContext?: string;

  @IsOptional()
  @IsString()
  sourceDocumentText?: string;

  @IsOptional()
  @IsString()
  model?: string;
}
