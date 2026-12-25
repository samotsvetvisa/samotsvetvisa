import type { Metadata } from "next";
import { DnvCalculatorPage } from "../components/DnvCalculatorPage";
import { pageMetadata } from "../site";

export const metadata: Metadata = pageMetadata({ title: "Калькулятор дохода для визы кочевника в Испанию, 2027 год", description: "Сколько дохода нужно на визу цифрового кочевника в Испанию в 2027 году: расчет в рублях, евро и долларах, на одного и на семью.", path: "/spain-dnv-calculator" });

export default function Page() { return <DnvCalculatorPage />; }
