"use client";

import type { Question } from "@/src/types/quiz";

type QuestionCardProps = {
  question: Question;
  index: number;
  total: number;
  selected?: "A" | "B" | "C" | "D";
  onSelect: (value: "A" | "B" | "C" | "D") => void;
};

export function QuestionCard({
  question,
  index,
  total,
  selected,
  onSelect,
}: QuestionCardProps) {
  const locked = Boolean(selected);

  return (
    <section className="glass-surface mx-auto w-full max-w-4xl rounded-2xl border border-[--border] p-5 md:p-8">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-[--tx-2]">
          Câu {index + 1} / {total}
        </p>
        {locked ? (
          <span className="rounded-full border border-[--border-2] bg-[--bg-2] px-3 py-1 text-xs text-[--tx-2]">
            Đã khóa đáp án
          </span>
        ) : null}
      </div>

      <h2 className="mx-auto max-w-3xl text-center text-xl leading-relaxed text-[--tx] md:text-2xl">
        {question.question}
      </h2>

      <div className="mx-auto mt-7 w-full max-w-3xl space-y-3">
        {question.options.map((option) => {
          const isCorrect = option.id === question.correctAnswer;
          const isSelected = option.id === selected;

          const statusClass = !locked
            ? "border-[--border] bg-[--bg-2] text-[--tx] hover:-translate-y-0.5 hover:border-[--border-2]"
            : isCorrect
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : isSelected
                ? "border-rose-300 bg-rose-50 text-rose-700"
                : "border-[--border] bg-[--bg-2] text-[--tx-2]";

          return (
            <button
              key={option.id}
              type="button"
              disabled={locked}
              onClick={() => onSelect(option.id)}
              className={`w-full rounded-xl border px-4 py-3 text-left transition ${statusClass}`}
            >
              <p className="text-sm text-[--tx-2]">Đáp án {option.id}</p>
              <p className="mt-1 text-base">{option.text}</p>
            </button>
          );
        })}
      </div>

      {locked && selected !== question.correctAnswer ? (
        <p className="mx-auto mt-5 w-full max-w-3xl rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Bạn chọn sai. Đáp án đúng là <strong>{question.correctAnswer}</strong>.
        </p>
      ) : null}
    </section>
  );
}
