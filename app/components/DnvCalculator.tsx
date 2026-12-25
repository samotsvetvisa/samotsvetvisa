"use client";

import { useState } from "react";
import { dnvThreshold, SMI_MONTH, SMI_PAYMENT } from "../content/dnv-income";
import { SITE_URL } from "../site";

type Locale = "ru" | "en";
type Currency = "EUR" | "RUB" | "USD" | "GBP" | "OTHER";

/** Сколько единиц валюты дают за один евро: кросс-курсы Банка России на 25 декабря 2026 года. */
const rates: Record<Currency, string> = { EUR: "1", RUB: "87.61", USD: "1.068", GBP: "0.838", OTHER: "" };
const signs: Record<Currency, string> = { EUR: "€", RUB: "₽", USD: "$", GBP: "£", OTHER: "" };

const copy = {
  ru: {
    income: "Доход в месяц до налогов",
    currency: "Валюта",
    currencies: { EUR: "евро", RUB: "рубли", USD: "доллары", GBP: "фунты", OTHER: "другая" },
    rate: "Сколько Вашей валюты стоит €1",
    rateHint: "Курс Банка России на 25 декабря 2026 года. Можно поставить свой.",
    family: "Кто едет с Вами",
    families: ["Еду один или одна", "Плюс один человек", "Плюс два человека", "Плюс три человека", "Плюс четыре человека"],
    empty: "Введите доход и курс",
    pass: "По доходу проходите",
    tight: "Проходите, но запас меньше 10%",
    between: "Вы между двумя способами счета",
    fail: "До порога не хватает",
    passText: "Доход выше порога больше чем на 10%. Дальше проверьте, что та же сумма видна в договоре, счетах и выписке.",
    tightText: "Небольшое падение курса или один слабый месяц опустят Вас ниже порога. Добавьте второй договор или покажите месяцы с большей суммой.",
    betweenText: "Выше расчета от одной выплаты, ниже расчета от двенадцати месяцев. До подачи спросите консульство или UGE, как считают они.",
    failText: "Сумма ниже обоих расчетов. Нужен еще один договор, повышение или другой маршрут.",
    yours: "Ваш доход",
    needed: "Порог",
    gap: "Не хватает",
    spare: "Запас",
    single: "Счет от одной выплаты",
    drop: (value: string, ok: boolean) => `Если Ваша валюта подешевеет на 10%, останется ${value}: ${ok ? "порог все еще пройден" : "ниже порога"}.`,
    copy: "Скопировать расчет",
    copied: "Скопировано",
    summary: (parts: { income: string; needed: string; people: number; result: string }) => `Виза цифрового кочевника в Испанию, 2027 год. Доход ${parts.income} в месяц, порог ${parts.needed} на ${parts.people} чел. ${parts.result}. Калькулятор: ${SITE_URL}/spain-dnv-calculator/`,
  },
  en: {
    income: "Monthly income before tax",
    currency: "Currency",
    currencies: { EUR: "euros", RUB: "roubles", USD: "US dollars", GBP: "pounds", OTHER: "other" },
    rate: "Units of your currency per €1",
    rateHint: "Bank of Russia rates for 25 December 2026. Enter your own if it differs.",
    family: "Who is moving with you",
    families: ["Nobody, I am moving alone", "One person", "Two people", "Three people", "Four people"],
    empty: "Enter your income and the rate",
    pass: "Your income is above the threshold",
    tight: "Above the threshold by less than 10%",
    between: "You fall between two methods of calculation",
    fail: "Your income is below the threshold",
    passText: "You are more than 10% above the threshold. Next, check that the same amount appears in the contract, invoices and bank statement.",
    tightText: "A small move in the exchange rate or one weak month would take you below the threshold. Add a second contract or show months with higher income.",
    betweenText: "Above the figure based on one payment, below the figure based on twelve months. Ask the consulate or UGE which method they use before you file.",
    failText: "The amount is below both figures. You need another contract, a pay rise or a different route.",
    yours: "Your income",
    needed: "Threshold",
    gap: "Shortfall",
    spare: "Margin",
    single: "Figure based on one payment",
    drop: (value: string, ok: boolean) => `If your currency loses 10%, you are left with ${value}: ${ok ? "still above the threshold" : "below the threshold"}.`,
    copy: "Copy the calculation",
    copied: "Copied",
    summary: (parts: { income: string; needed: string; people: number; result: string }) => `Spain digital nomad visa, 2027. Income ${parts.income} a month, threshold ${parts.needed} for ${parts.people}. ${parts.result}. Calculator: ${SITE_URL}/en/spain-dnv-calculator/`,
  },
} as const;

function parse(value: string) {
  const number = Number(value.replace(/[\s\u00A0]/g, "").replace(",", "."));
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export function DnvCalculator({ locale = "ru" }: { locale?: Locale }) {
  const text = copy[locale];
  const [income, setIncome] = useState("230000");
  const [currency, setCurrency] = useState<Currency>("RUB");
  const [rate, setRate] = useState(rates.RUB);
  const [family, setFamily] = useState(0);
  const [copied, setCopied] = useState(false);

  const euro = (value: number) => `€${Math.round(value).toLocaleString(locale === "ru" ? "ru-RU" : "en-GB")}`;
  const local = (value: number) => `${Math.round(value).toLocaleString(locale === "ru" ? "ru-RU" : "en-GB")}${signs[currency] ? `\u00A0${signs[currency]}` : ""}`;
  const amount = parse(income);
  const perEuro = parse(rate);
  const ready = amount > 0 && perEuro > 0;
  const inEuro = ready ? amount / perEuro : 0;
  const strict = dnvThreshold(SMI_MONTH, family);
  const single = dnvThreshold(SMI_PAYMENT, family);
  const state = !ready ? "empty" : inEuro >= strict * 1.1 ? "pass" : inEuro >= strict ? "tight" : inEuro >= single ? "between" : "fail";
  const difference = Math.abs(inEuro - strict);
  const max = Math.max(strict * 1.35, inEuro * 1.05);
  const share = (value: number) => `${Math.min(100, (value / max) * 100).toFixed(2)}%`;
  const details = { empty: "", pass: text.passText, tight: text.tightText, between: text.betweenText, fail: text.failText }[state];
  const title = text[state];

  const chooseCurrency = (next: Currency) => { setCurrency(next); setRate(rates[next]); setCopied(false); };
  const copySummary = async () => {
    const result = `${inEuro >= strict ? text.spare : text.gap}: ${euro(difference)}`;
    try {
      await navigator.clipboard.writeText(text.summary({ income: euro(inEuro), needed: euro(strict), people: family + 1, result }));
      setCopied(true);
    } catch { setCopied(false); }
  };

  return <div className="dnv-calc">
    <form className="assessment-form dnv-calc-form" onSubmit={(event) => event.preventDefault()}>
      <div className="dnv-calc-row">
        <label htmlFor="dnv-income">{text.income}<input id="dnv-income" inputMode="decimal" autoComplete="off" value={income} onChange={(event) => { setIncome(event.target.value); setCopied(false); }} /></label>
        <label htmlFor="dnv-currency">{text.currency}<select id="dnv-currency" value={currency} onChange={(event) => chooseCurrency(event.target.value as Currency)}>{(Object.keys(rates) as Currency[]).map((code) => <option key={code} value={code}>{text.currencies[code]}</option>)}</select></label>
      </div>
      {currency !== "EUR" && <label htmlFor="dnv-rate">{text.rate}<input id="dnv-rate" inputMode="decimal" autoComplete="off" value={rate} onChange={(event) => { setRate(event.target.value); setCopied(false); }} /><span className="field-hint">{text.rateHint}</span></label>}
      <label htmlFor="dnv-family">{text.family}<select id="dnv-family" value={family} onChange={(event) => { setFamily(Number(event.target.value)); setCopied(false); }}>{text.families.map((label, index) => <option key={label} value={index}>{label}</option>)}</select></label>
    </form>
    <div className={`dnv-calc-result dnv-calc-${state}`} aria-live="polite">
      <h2>{title}</h2>
      {ready && <>
        <div className="dnv-calc-scale" aria-hidden="true"><i style={{ width: share(inEuro) }} /><b style={{ left: share(single) }} /><b className="is-main" style={{ left: share(strict) }} /></div>
        <dl>
          <div><dt>{text.yours}</dt><dd>{euro(inEuro)}</dd></div>
          <div><dt>{text.needed}</dt><dd>{euro(strict)}</dd></div>
          <div><dt>{inEuro >= strict ? text.spare : text.gap}</dt><dd>{euro(difference)}{currency !== "EUR" && <small>{local(difference * perEuro)}</small>}</dd></div>
          <div><dt>{text.single}</dt><dd>{euro(single)}</dd></div>
        </dl>
        <p>{details}</p>
        {currency !== "EUR" && inEuro >= strict && <p>{text.drop(euro(inEuro * 0.9), inEuro * 0.9 >= strict)}</p>}
        <button type="button" className="button button-secondary" onClick={copySummary}>{copied ? text.copied : text.copy}</button>
      </>}
    </div>
  </div>;
}
