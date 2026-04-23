import hcmData from "@/src/data/hcm.json";
import vnrData from "@/src/data/vnr.json";
import vnrPtData from "@/src/data/vnr_pt.json";
import type { Question, SubjectId, SubjectQuiz } from "@/src/types/quiz";

const stripNoise = (value: string) =>
  value
    .replace(/\(\s*NHUNG\s+HO[ÀA]NG\s*\)/gi, "")
    .replace(/\(\s*NHUNG\s+HOANG\s*\)/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();

const toValidQuestions = (items: unknown[]): Question[] => {
  return items
    .map((item, index) => {
      const current = item as {
        id?: string;
        question?: string;
        options?: Array<{ id?: string; text?: string }>;
        correctAnswer?: string;
      };
      if (!current.question || !current.options || !current.correctAnswer) {
        return null;
      }

      const normalizedOptions = current.options
        .filter((option) => option.id && option.text)
        .map((option) => ({
          id: option.id?.toUpperCase() as Question["options"][number]["id"],
          text: stripNoise(option.text as string),
        }))
        .filter((option) => ["A", "B", "C", "D"].includes(option.id));

      const normalizedAnswer = current.correctAnswer.toUpperCase();
      if (
        normalizedOptions.length < 2 ||
        !["A", "B", "C", "D"].includes(normalizedAnswer)
      ) {
        return null;
      }

      return {
        id: current.id || `q${index + 1}`,
        question: stripNoise(current.question),
        options: normalizedOptions,
        correctAnswer: normalizedAnswer as Question["correctAnswer"],
      };
    })
    .filter((question): question is Question => Boolean(question));
};

export const SUBJECTS: Record<SubjectId, SubjectQuiz> = {
  HCM: {
    id: "HCM",
    name: "HCM",
    description: "Môn Tư tưởng Hồ Chí Minh",
    questions: toValidQuestions(hcmData as unknown[]),
  },
  VNR: {
    id: "VNR",
    name: "VNR",
    description: "Môn Lịch sử Đảng Cộng sản Việt Nam",
    questions: toValidQuestions(vnrData as unknown[]),
  },
  VNR_PT: {
    id: "VNR_PT",
    name: "VNR PT",
    description: "VNR202 — 150 câu trắc nghiệm cực khó (ôn thi nâng cao)",
    questions: toValidQuestions(vnrPtData as unknown[]),
  },
};
