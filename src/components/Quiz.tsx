"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { quizQuestions, type QuizQuestion } from "@/lib/quiz";

type AnswersById = Record<string, string | undefined>;

type QuizState =
  | { kind: "inProgress"; currentIndex: number; answers: AnswersById }
  | { kind: "submitted"; answers: AnswersById };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function computeScore(questions: QuizQuestion[], answers: AnswersById) {
  return questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctOptionId ? 1 : 0);
  }, 0);
}

export function Quiz() {
  const reducedMotion = useReducedMotion();
  const [state, setState] = React.useState<QuizState>({
    kind: "inProgress",
    currentIndex: 0,
    answers: {},
  });

  const questions = quizQuestions;

  const currentIndex = state.kind === "inProgress" ? state.currentIndex : 0;
  const answers = state.answers;

  const currentQuestion =
    state.kind === "inProgress" ? questions[state.currentIndex] : null;

  const total = questions.length;
  const canGoBack = state.kind === "inProgress" && state.currentIndex > 0;

  const currentAnswered =
    state.kind === "inProgress" &&
    Boolean(answers[questions[state.currentIndex].id]);

  const canGoNext =
    state.kind === "inProgress" &&
    state.currentIndex < total - 1 &&
    currentAnswered;

  const allAnswered = questions.every((q) => Boolean(answers[q.id]));

  function setAnswer(questionId: string, optionId: string) {
    setState((prev) => {
      const nextAnswers = { ...prev.answers, [questionId]: optionId };
      if (prev.kind === "submitted") return { kind: "submitted", answers: nextAnswers };
      return { kind: "inProgress", currentIndex: prev.currentIndex, answers: nextAnswers };
    });
  }

  function go(delta: number) {
    setState((prev) => {
      if (prev.kind !== "inProgress") return prev;
      const nextIndex = clamp(prev.currentIndex + delta, 0, total - 1);
      return { ...prev, currentIndex: nextIndex };
    });
  }

  function submit() {
    if (!allAnswered) return;
    setState((prev) => ({ kind: "submitted", answers: prev.answers }));
  }

  function restart() {
    setState({ kind: "inProgress", currentIndex: 0, answers: {} });
  }

  const score = computeScore(questions, answers);

  return (
    <div className="relative">
      <div className="mx-auto w-[1120px] max-w-[1120px] rounded-[44px] bg-white/65 p-10 shadow-[0_24px_80px_rgba(16,24,40,0.08)] backdrop-blur">
        <header className="text-center">
          <h1 className="font-serif text-[74px] font-semibold italic leading-[1] tracking-tight text-slate-700">
            Test Your <span className="text-sky-600">Knowledge</span>
          </h1>
          <div className="mx-auto mt-4 inline-flex items-center rounded-xl bg-white/75 px-6 py-2 text-sm text-slate-700 shadow-sm">
            Answer all questions to see your results
          </div>
        </header>

        <div className="mx-auto mt-10 max-w-[740px]">
          <ProgressBar total={total} currentIndex={currentIndex} />

          <div className="mt-6">
            <AnimatePresence mode="wait" initial={false}>
              {state.kind === "inProgress" && currentQuestion ? (
                <motion.div
                  key={currentQuestion.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <QuestionCard
                    index={state.currentIndex}
                    total={total}
                    question={currentQuestion}
                    value={answers[currentQuestion.id]}
                    onChange={(optId) => setAnswer(currentQuestion.id, optId)}
                  />

                  <div className="mt-8 flex items-center justify-end gap-3">
                    <NavButton
                      disabled={!canGoBack}
                      ariaLabel="Go to previous question"
                      onClick={() => go(-1)}
                      icon={<ArrowLeftIcon className="h-5 w-5" />}
                    />
                    <NavButton
                      disabled={!canGoNext}
                      ariaLabel="Go to next question"
                      onClick={() => go(1)}
                      icon={<ArrowRightIcon className="h-5 w-5" />}
                    />
                  </div>

                  {state.currentIndex === total - 1 ? (
                    <div className="mt-8 flex justify-end">
                      <button
                        type="button"
                        onClick={submit}
                        disabled={!allAnswered}
                        className="rounded-xl bg-gradient-to-b from-sky-100 to-sky-200 px-8 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:from-sky-200 hover:to-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Submit
                      </button>
                    </div>
                  ) : null}
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <ResultsCard
                    total={total}
                    score={score}
                    onRestart={restart}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ total, currentIndex }: { total: number; currentIndex: number }) {
  return (
    <div className="mx-auto flex w-full items-center gap-2" aria-label="Quiz progress">
      {Array.from({ length: total }).map((_, i) => {
        const active = i <= currentIndex;
        return (
          <div
            key={i}
            className={[
              "h-[6px] flex-1 rounded-full",
              active ? "bg-slate-700" : "bg-slate-200/70",
            ].join(" ")}
          />
        );
      })}
    </div>
  );
}

function QuestionCard({
  index,
  total,
  question,
  value,
  onChange,
}: {
  index: number;
  total: number;
  question: QuizQuestion;
  value?: string;
  onChange: (optionId: string) => void;
}) {
  const groupId = `quiz-${question.id}`;

  return (
    <section aria-labelledby={`${groupId}-label`}>
      <div className="rounded-2xl border border-sky-200/60 bg-gradient-to-b from-sky-50 to-sky-100 px-6 py-5 text-center text-[18px] font-semibold text-slate-700 shadow-[0_6px_24px_rgba(2,132,199,0.08)]">
        <div id={`${groupId}-label`}>
          {index + 1}. {question.prompt}
        </div>
      </div>

      <fieldset className="mt-4" aria-describedby={`${groupId}-help`}>
        <legend className="sr-only">{question.prompt}</legend>
        <p id={`${groupId}-help`} className="sr-only">
          Choose one option.
        </p>

        <div className="mt-3 space-y-4">
          {question.options.map((opt) => {
            const checked = opt.id === value;
            return (
              <label
                key={opt.id}
                className={[
                  "group flex cursor-pointer items-center justify-center rounded-2xl border px-6 py-5 text-[18px] font-semibold shadow-sm transition",
                  "focus-within:ring-2 focus-within:ring-sky-400 focus-within:ring-offset-2 focus-within:ring-offset-transparent",
                  checked
                    ? "border-sky-300 bg-gradient-to-b from-sky-100 to-sky-200"
                    : "border-sky-200/60 bg-white/55 hover:border-sky-300 hover:bg-white/75",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={groupId}
                  value={opt.id}
                  checked={checked}
                  onChange={() => onChange(opt.id)}
                  className="sr-only"
                />
                <span className="text-slate-700">{opt.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="sr-only" aria-live="polite">
        Question {index + 1} of {total}
      </div>
    </section>
  );
}

function NavButton({
  disabled,
  onClick,
  icon,
  ariaLabel,
}: {
  disabled: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={[
        "inline-flex h-12 w-12 items-center justify-center rounded-xl",
        "bg-gradient-to-b from-sky-100 to-sky-200 text-slate-700 shadow-sm",
        "transition hover:from-sky-200 hover:to-sky-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
        "disabled:cursor-not-allowed disabled:opacity-50",
      ].join(" ")}
    >
      {icon}
    </button>
  );
}

function ResultsCard({
  total,
  score,
  onRestart,
}: {
  total: number;
  score: number;
  onRestart: () => void;
}) {
  return (
    <section aria-labelledby="results-title" className="text-center">
      <div className="rounded-2xl border border-sky-200/60 bg-gradient-to-b from-sky-50 to-sky-100 px-6 py-8 shadow-[0_6px_24px_rgba(2,132,199,0.08)]">
        <h2 id="results-title" className="text-2xl font-semibold text-slate-700">
          Results
        </h2>
        <p className="mt-2 text-slate-600">
          You scored <span className="font-semibold text-slate-700">{score}</span> out of{" "}
          <span className="font-semibold text-slate-700">{total}</span>.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onRestart}
            className="rounded-xl bg-white/80 px-8 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Restart
          </button>
        </div>
      </div>
    </section>
  );
}
