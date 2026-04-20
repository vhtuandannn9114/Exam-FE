"use client";

type QuestionNavigatorProps = {
  total: number;
  currentIndex: number;
  answers: Record<string, "A" | "B" | "C" | "D">;
  resultByQuestion: Record<string, "correct" | "wrong" | "unanswered">;
  ids: string[];
  onJump: (index: number) => void;
};

export function QuestionNavigator({
  total,
  currentIndex,
  answers,
  resultByQuestion,
  ids,
  onJump,
}: QuestionNavigatorProps) {
  return (
    <section className="glass-surface rounded-2xl border border-[--border] p-4 lg:sticky lg:top-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm uppercase tracking-[0.16em] text-[--tx-3]">
          Danh sách câu hỏi
        </h2>
        <p className="text-sm text-[--tx-2]">{total} câu</p>
      </div>

      <div className="grid max-h-[70vh] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-5">
        {ids.map((id, index) => {
          const answered = Boolean(answers[id]);
          const result = resultByQuestion[id];
          const active = index === currentIndex;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onJump(index)}
              className={`h-10 rounded-lg border text-sm transition ${
                active
                  ? "border-[--accent] bg-[--accent] text-[--accent-contrast]"
                  : result === "wrong"
                    ? "border-rose-300 bg-rose-50 text-rose-700"
                    : result === "correct"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : answered
                    ? "border-[--border-2] bg-[--surface] text-[--tx]"
                    : "border-[--border] bg-[--bg-2] text-[--tx-2] hover:border-[--border-2] hover:text-[--tx]"
              }`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </section>
  );
}
