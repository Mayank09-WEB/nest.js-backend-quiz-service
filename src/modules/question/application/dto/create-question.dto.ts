export class CreateQuestionDto {
  quizId: string;
  text: string;
  options: string[];
  correctAnswer: string;
}
