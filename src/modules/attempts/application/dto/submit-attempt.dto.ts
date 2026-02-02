import { IsNotEmpty, IsArray } from 'class-validator';

export class SubmitAttemptDto {
  @IsNotEmpty()
  @IsArray()
  answers: string[]; // simplified for assignment
}
