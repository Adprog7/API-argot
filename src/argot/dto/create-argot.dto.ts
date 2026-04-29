import { IsString, IsInt, IsBoolean, IsNotEmpty, Min, Max } from 'class-validator';

export class CreateArgotDto {
  @IsString()
  @IsNotEmpty()
  mot!: string;

  @IsInt()
  @Min(1900)
  @Max(2100) // Pour respecter le format "yyyy" du sujet
  decenie!: number;

  @IsString()
  @IsNotEmpty()
  signification!: string;

  @IsBoolean()
  actuel!: boolean;

  @IsString()
  @IsNotEmpty()
  ville!: string;
}