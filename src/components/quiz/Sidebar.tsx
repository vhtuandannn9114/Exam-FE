"use client";

import type { SubjectId, SubjectQuiz } from "@/src/types/quiz";

type SidebarProps = {
  subjects: SubjectQuiz[];
  activeSubject: SubjectId;
  answeredCount: number;
  totalCount: number;
  onSelectSubject: (subject: SubjectId) => void;
};

export function Sidebar({
  subjects,
  activeSubject,
  answeredCount,
  totalCount,
  onSelectSubject,
}: SidebarProps) {
  return (
    <aside className="glass-surface sticky top-0 h-screen w-full max-w-xs border-r border-[--border] p-5 md:p-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[--tx-3]">Exam Pro</p>
        <h1 className="text-2xl text-[--tx]">Thi thử HCM & VNR</h1>
        <p className="text-sm text-[--tx-2]">Chọn môn học để bắt đầu làm bài.</p>
      </div>

      <div className="mt-8 space-y-3">
        {subjects.map((subject) => {
          const active = subject.id === activeSubject;
          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => onSelectSubject(subject.id)}
              className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                active
                  ? "border-[--accent] bg-[--accent-sub] text-[--tx]"
                  : "border-[--border] bg-[--bg-2] text-[--tx-2] hover:-translate-y-0.5 hover:border-[--border-2] hover:text-[--tx]"
              }`}
            >
              <p className="text-base">{subject.name}</p>
              <p className="mt-1 text-xs text-[--tx-3]">{subject.description}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-[--border] bg-[--bg-2] p-4">
        <p className="text-xs uppercase tracking-[0.15em] text-[--tx-3]">Tiến độ</p>
        <p className="mt-2 text-3xl text-[--tx]">
          {answeredCount}/{totalCount}
        </p>
        <p className="mt-1 text-sm text-[--tx-2]">Số câu đã trả lời</p>
      </div>
    </aside>
  );
}
