export type SubjectId = "HCM" | "VNR" | "VNR_PT";

export type Option = {
  id: "A" | "B" | "C" | "D";
  text: string;
};

export type Question = {
  id: string;
  question: string;
  options: Option[];
  correctAnswer: Option["id"];
};

export type SubjectQuiz = {
  id: SubjectId;
  name: string;
  description: string;
  questions: Question[];
};

export type AnswersMap = Record<string, Option["id"]>;
