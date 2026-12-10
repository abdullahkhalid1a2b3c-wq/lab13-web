import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Code2, Layers, GitBranch } from 'lucide-react';

const reviewQuestions = [
  {
    id: 1,
    question: "Why do we use the spread operator when updating state?",
    tag: "Immutability & Spread",
    icon: Code2,
    accent: "text-indigo-600 bg-indigo-50 border-indigo-200/70",
    badge: "bg-indigo-600 text-white",
    summary: "Creates shallow copies so React detects reference changes while preserving sibling properties.",
    points: [
      {
        title: "Immutability & Reference Equality",
        detail: "React compares state with Object.is(). Mutating an object directly keeps the same reference and skips re-renders, whereas ",
        code: "...prev",
        suffix: " creates a new reference."
      },
      {
        title: "Preserving Sibling Properties",
        detail: "Updating one field without losing others: ",
        code: "setProfile(prev => ({ ...prev, [field]: value }))",
        suffix: "."
      },
      {
        title: "Safe Functional Updates",
        detail: "Combining ",
        code: "prev => ...",
        suffix: " with spread guarantees updates always build on the latest state snapshot."
      }
    ]
  },
  {
    id: 2,
    question: "What problems does useContext solve?",
    tag: "Context API",
    icon: GitBranch,
    accent: "text-emerald-600 bg-emerald-50 border-emerald-200/70",
    badge: "bg-emerald-600 text-white",
    summary: "Eliminates prop drilling by sharing global state directly with any descendant component.",
    points: [
      {
        title: "Eliminates Prop Drilling",
        detail: "Avoids threading props through intermediate components. Any child reads ",
        code: "useRole()",
        suffix: " directly via React Context."
      },
      {
        title: "Centralized Role & Access Control",
        detail: "A single ",
        code: "<RoleProvider>",
        suffix: " supplies role, toggleRole, and isAdmin to RoleSwitcher, BookList, and BookCard."
      },
      {
        title: "Automatic Reactive Updates",
        detail: "When ",
        code: "role",
        suffix: " changes in context, all subscribed components re-render in sync."
      }
    ]
  },
  {
    id: 3,
    question: "What are the benefits of splitting state and logic into components?",
    tag: "Component Architecture",
    icon: Layers,
    accent: "text-amber-600 bg-amber-50 border-amber-200/70",
    badge: "bg-amber-600 text-white",
    summary: "Enforces single responsibility, isolates re-renders, and keeps codebases modular and testable.",
    points: [
      {
        title: "Single Responsibility & Clarity",
        detail: "Each module owns one concern: ",
        code: "ProfileEditor",
        suffix: " (object state), BookList (array CRUD), BookCard (display), EditForm (inline editing)."
      },
      {
        title: "Isolated Re-renders",
        detail: "Typing in ",
        code: "ProfileEditor",
        suffix: " only re-renders the sidebar without touching the BookList grid."
      },
      {
        title: "Reusability & Maintainability",
        detail: "Focused components like ",
        code: "<BookCard />",
        suffix: " and <EditForm /> can be tested, styled, and extended independently."
      }
    ]
  }
];

export default function WrapUpSection() {
  const [openIds, setOpenIds] = useState(() => new Set([1, 2, 3]));

  const toggleQuestion = (id) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allOpen = openIds.size === reviewQuestions.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(reviewQuestions.map(q => q.id)));
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 p-6 card-shadow" aria-label="Lab 13 Review Questions">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Lab 13 Wrap-Up & Review Questions</h2>
            <p className="text-xs text-slate-500 font-medium">Core React concepts demonstrated in this dashboard</p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="self-start sm:self-auto px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-xl border border-slate-200/80 hover:bg-slate-200/70 transition-smooth flex items-center gap-1.5 cursor-pointer"
        >
          {allOpen ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Collapse All</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Expand All</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        {reviewQuestions.map(({ id, question, tag, icon: Icon, accent, badge, summary, points }) => {
          const isOpen = openIds.has(id);
          return (
            <div
              key={id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen ? 'border-slate-300/90 bg-slate-50/50 shadow-sm' : 'border-slate-200/80 bg-white hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleQuestion(id)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-3.5 p-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span className={`w-7 h-7 rounded-lg text-xs font-bold font-mono flex items-center justify-center shrink-0 ${badge}`}>
                  0{id}
                </span>
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 hidden sm:flex ${accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {tag}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {question}
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-200/70 bg-white/80 animate-slide-down">
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mb-3 pt-2">
                    {summary}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {points.map((pt, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-600 leading-relaxed"
                      >
                        <div className="font-bold text-slate-800 mb-1">{pt.title}</div>
                        <p>
                          {pt.detail}
                          <code className="font-mono text-[11px] text-indigo-700 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded">
                            {pt.code}
                          </code>
                          {pt.suffix}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}