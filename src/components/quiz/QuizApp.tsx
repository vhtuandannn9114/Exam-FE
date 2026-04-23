"use client";

import { useEffect, useMemo, useState } from "react";
import { QuestionCard } from "@/src/components/quiz/QuestionCard";
import { QuestionNavigator } from "@/src/components/quiz/QuestionNavigator";
import { Sidebar } from "@/src/components/quiz/Sidebar";
import { SUBJECTS } from "@/src/data/subjects";
import type { AnswersMap, SubjectId, SubjectQuiz } from "@/src/types/quiz";

const STORAGE_PREFIX = "exam-pro-state";

type PersistedState = {
  currentIndex: number;
  answers: AnswersMap;
  finished: boolean;
};

const getStorageKey = (subjectId: SubjectId) => `${STORAGE_PREFIX}-${subjectId}`;

const subjectList = Object.values(SUBJECTS);
const subjectIds = Object.keys(SUBJECTS) as SubjectId[];
const emptyState: PersistedState = {
  currentIndex: 0,
  answers: {},
  finished: false,
};

const createEmptyProgressMap = (): Record<SubjectId, PersistedState> =>
  subjectIds.reduce(
    (acc, id) => {
      acc[id] = { ...emptyState };
      return acc;
    },
    {} as Record<SubjectId, PersistedState>,
  );

export function QuizApp() {
  const [subjectId, setSubjectId] = useState<SubjectId>("HCM");
  const [progressMap, setProgressMap] = useState<Record<SubjectId, PersistedState>>(
    createEmptyProgressMap,
  );
  const [isHydrated, setIsHydrated] = useState(false);

  const currentSubject: SubjectQuiz = SUBJECTS[subjectId];
  const questions = currentSubject.questions;
  const currentState = progressMap[subjectId];
  const currentIndex = Math.min(currentState.currentIndex, questions.length - 1);
  const answers = currentState.answers;
  const finished = currentState.finished;
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const buildState = (id: SubjectId): PersistedState => {
      const raw = localStorage.getItem(getStorageKey(id));
      if (!raw) {
        return { ...emptyState };
      }
      try {
        const parsed = JSON.parse(raw) as PersistedState;
        return {
          currentIndex: parsed.currentIndex ?? 0,
          answers: parsed.answers ?? {},
          finished: Boolean(parsed.finished),
        };
      } catch {
        return { ...emptyState };
      }
    };

    setProgressMap(
      subjectIds.reduce(
        (acc, id) => {
          acc[id] = buildState(id);
          return acc;
        },
        {} as Record<SubjectId, PersistedState>,
      ),
    );
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !isHydrated) {
      return;
    }
    subjectIds.forEach((id) => {
      localStorage.setItem(getStorageKey(id), JSON.stringify(progressMap[id]));
    });
  }, [progressMap, isHydrated]);

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id]).length,
    [answers, questions],
  );

  const score = useMemo(
    () =>
      questions.reduce((total, question) => {
        return answers[question.id] === question.correctAnswer ? total + 1 : total;
      }, 0),
    [answers, questions],
  );

  const resultByQuestion = useMemo(() => {
    return questions.reduce<Record<string, "correct" | "wrong" | "unanswered">>(
      (acc, question) => {
        const selected = answers[question.id];
        if (!selected) {
          acc[question.id] = "unanswered";
          return acc;
        }
        acc[question.id] = selected === question.correctAnswer ? "correct" : "wrong";
        return acc;
      },
      {},
    );
  }, [answers, questions]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < questions.length - 1;

  const handleSelect = (answer: "A" | "B" | "C" | "D") => {
    if (!currentQuestion || answers[currentQuestion.id]) {
      return;
    }
    setProgressMap((prev) => ({
      ...prev,
      [subjectId]: {
        ...prev[subjectId],
        answers: { ...prev[subjectId].answers, [currentQuestion.id]: answer },
      },
    }));
  };

  const handleSubmit = () => {
    setProgressMap((prev) => ({
      ...prev,
      [subjectId]: {
        ...prev[subjectId],
        finished: true,
      },
    }));
  };

  const handleReset = () => {
    setProgressMap((prev) => ({
      ...prev,
      [subjectId]: {
        currentIndex: 0,
        answers: {},
        finished: false,
      },
    }));
    localStorage.removeItem(getStorageKey(subjectId));
  };

  return (
    <div className="min-h-screen text-[--tx]">
      <div className="mx-auto flex max-w-[1500px] flex-col md:flex-row">
        <Sidebar
          subjects={subjectList}
          activeSubject={subjectId}
          answeredCount={answeredCount}
          totalCount={questions.length}
          onSelectSubject={setSubjectId}
        />

        <main className="w-full p-4 md:p-6 lg:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[--tx-3]">Môn học</p>
              <h2 className="mt-1 text-3xl">{currentSubject.name}</h2>
            </div>
            <div className="rounded-xl border border-[--border] bg-[--bg-2] px-4 py-2 text-sm text-[--tx-2]">
              Đúng {score}/{questions.length}
            </div>
          </div>

          {currentQuestion ? (
            <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
              <div className="space-y-4">
                <QuestionCard
                  question={currentQuestion}
                  index={currentIndex}
                  total={questions.length}
                  selected={answers[currentQuestion.id]}
                  onSelect={handleSelect}
                />

                <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={!canGoPrev}
                      onClick={() =>
                        setProgressMap((prev) => ({
                          ...prev,
                          [subjectId]: {
                            ...prev[subjectId],
                            currentIndex: Math.max(prev[subjectId].currentIndex - 1, 0),
                          },
                        }))
                      }
                      className="rounded-lg border border-[--border] bg-[--surface] px-4 py-2 text-sm text-[--tx] transition hover:border-[--border-2] hover:bg-[--bg-2] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Câu trước
                    </button>
                    <button
                      type="button"
                      disabled={!canGoNext}
                      onClick={() =>
                        setProgressMap((prev) => ({
                          ...prev,
                          [subjectId]: {
                            ...prev[subjectId],
                            currentIndex: Math.min(
                              prev[subjectId].currentIndex + 1,
                              questions.length - 1,
                            ),
                          },
                        }))
                      }
                      className="rounded-lg border border-[--border] bg-[--surface] px-4 py-2 text-sm text-[--tx] transition hover:border-[--border-2] hover:bg-[--bg-2] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Câu sau
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="rounded-lg bg-[--accent] px-4 py-2 text-sm text-[--accent-contrast] transition hover:opacity-90"
                    >
                      Chấm điểm
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-lg border border-[--border] bg-[--surface] px-4 py-2 text-sm text-[--tx] transition hover:border-[--border-2] hover:bg-[--bg-2]"
                    >
                      Làm lại
                    </button>
                  </div>
                </div>

                {finished ? (
                  <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[--accent] bg-[--accent-sub] px-5 py-4 text-[--accent-contrast]">
                    <p className="text-sm uppercase tracking-[0.15em]">Kết quả cuối bài</p>
                    <p className="mt-1 text-2xl">
                      {score}/{questions.length} câu đúng
                    </p>
                    <p className="mt-1 text-sm">
                      Tỷ lệ đúng: {((score / questions.length) * 100).toFixed(2)}%
                    </p>
                  </div>
                ) : null}
              </div>

              <QuestionNavigator
                total={questions.length}
                currentIndex={currentIndex}
                answers={answers}
                resultByQuestion={resultByQuestion}
                ids={questions.map((question) => question.id)}
                onJump={(index) =>
                  setProgressMap((prev) => ({
                    ...prev,
                    [subjectId]: {
                      ...prev[subjectId],
                      currentIndex: index,
                    },
                  }))
                }
              />
            </div>
          ) : (
            <div className="glass-surface rounded-2xl border border-[--border] p-6">
              <p>Không có câu hỏi hợp lệ trong bộ đề này.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
