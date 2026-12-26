"use client";

import Link from "next/link";
import { useState } from "react";
import { checkAdvice, checkQuestions, reasonCounts, REFUSALS, type CheckedReason } from "../content/global-talent-check";
import { SITE_URL } from "../site";

type Locale = "ru" | "en";

const copy = {
  ru: {
    waiting: "Ответьте на десять вопросов",
    waitingText: "Здесь появится одно место, с которого стоит начать, и три шага к нему.",
    progress: (done: number, total: number) => `Отвечено: ${done} из ${total}`,
    clean: "Явной дыры не видно",
    cleanText: "По этим вопросам документы держатся. Дальше идут мелочи, на которых тоже спотыкаются.",
    cleanSteps: ["Одно и то же число совпадает во всех документах.", "Даты и должности в письмах такие же, как в CV.", "В имени файла стоит критерий, к которому он относится."],
    steps: "Что сделать",
    next: "Потом посмотрите сюда",
    of: "из",
    copy: "Скопировать план",
    copied: "Скопировано",
    reset: "Ответить заново",
    audit: "Проверить документы вместе: €290, пять рабочих дней",
    summary: (start: string, steps: readonly string[], next: string) => `Документы на Global Talent, самопроверка.\n${start}.\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}${next ? `\nПотом: ${next}.` : ""}\n${SITE_URL}/global-talent-check/`,
  },
  en: {
    waiting: "Answer ten questions",
    waitingText: "One place to start and three steps will appear here.",
    progress: (done: number, total: number) => `Answered: ${done} of ${total}`,
    clean: "No obvious gap",
    cleanText: "On these questions the documents hold. What remains are details that also trip people up.",
    cleanSteps: ["The same figure matches in every document.", "Dates and job titles in the letters match the CV.", "Each file name starts with the criterion it supports."],
    steps: "What to do",
    next: "Then look here",
    of: "of",
    copy: "Copy the plan",
    copied: "Copied",
    reset: "Start again",
    audit: "Check the documents with us: €290, five working days",
    summary: (start: string, steps: readonly string[], next: string) => `Global Talent documents, self-check.\n${start}.\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}${next ? `\nThen: ${next}.` : ""}\n${SITE_URL}/en/global-talent-check/`,
  },
} as const;

export function GlobalTalentCheck({ locale = "ru" }: { locale?: Locale }) {
  const text = copy[locale];
  const questions = checkQuestions[locale];
  const advice = checkAdvice[locale];
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [copied, setCopied] = useState(false);

  const done = answers.filter((answer) => answer !== null).length;
  const ready = done === questions.length;

  const weak = (Object.keys(advice) as CheckedReason[])
    .map((reason) => {
      const own = questions.map((question, index) => (question.reason === reason ? answers[index] ?? 0 : null)).filter((value): value is number => value !== null);
      return { reason, risk: (own.reduce((sum, value) => sum + value, 0) / (own.length * 2)) * reasonCounts[reason] };
    })
    .filter(({ risk }) => risk > 0)
    .sort((a, b) => b.risk - a.risk);

  const first = ready ? weak[0] : undefined;
  const rest = weak.slice(1, 4);
  const title = !ready ? text.waiting : first ? advice[first.reason].start : text.clean;
  const steps = first ? advice[first.reason].steps : text.cleanSteps;

  const answer = (index: number, value: number) => {
    setAnswers((current) => current.map((old, position) => (position === index ? value : old)));
    setCopied(false);
  };
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(text.summary(title, steps, rest.map(({ reason }) => advice[reason].label.toLowerCase()).join(", ")));
      setCopied(true);
    } catch { setCopied(false); }
  };

  return <div className="gt-check">
    <form className="gt-check-form" onSubmit={(event) => event.preventDefault()}>
      {questions.map((question, index) => <fieldset key={question.text}>
        <legend><span>{index + 1}</span>{question.text}</legend>
        {question.options.map((option, value) => <label key={option}>
          <input type="radio" name={`gt-check-${index}`} checked={answers[index] === value} onChange={() => answer(index, value)} />
          <span>{option}</span>
        </label>)}
      </fieldset>)}
    </form>
    <div className="gt-check-result" aria-live="polite">
      <div className="gt-check-sticky">
        <p className="gt-check-progress">{text.progress(done, questions.length)}</p>
        <div className="gt-check-line" aria-hidden="true"><i style={{ width: `${(done / questions.length) * 100}%` }} /></div>
        <h2>{title}</h2>
        {!ready && <p>{text.waitingText}</p>}
        {ready && <>
          <p>{first ? advice[first.reason].seen : text.cleanText}</p>
          <h3>{text.steps}</h3>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          {rest.length > 0 && <><h3>{text.next}</h3><ul>{rest.map(({ reason }) => <li key={reason}><strong>{advice[reason].label}</strong><small>{reasonCounts[reason]} {text.of} {REFUSALS}</small></li>)}</ul></>}
          <div className="gt-check-actions">
            <button type="button" className="button button-secondary" onClick={copyPlan}>{copied ? text.copied : text.copy}</button>
            <button type="button" className="gt-check-reset" onClick={() => { setAnswers(questions.map(() => null)); setCopied(false); }}>{text.reset}</button>
          </div>
          <Link className="text-link" href={locale === "en" ? "/en/audit/" : "/audit/"}>{text.audit} <span aria-hidden="true">→</span></Link>
        </>}
      </div>
    </div>
  </div>;
}
