import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'Data tidak boleh kosong' })
  @MinLength(3)
  @MaxLength(199)
  name: string;
}
