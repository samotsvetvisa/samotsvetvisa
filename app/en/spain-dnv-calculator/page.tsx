import type { Metadata } from "next";
import { DnvCalculatorPage } from "../../components/DnvCalculatorPage";
import { pageMetadata } from "../../site";

export const metadata: Metadata = pageMetadata({ title: "Spain digital nomad visa income calculator, 2027", description: "How much income Spain’s digital nomad visa requires in 2027: enter your own currency and family size, compare both official methods.", path: "/en/spain-dnv-calculator", locale: "en" });

export default function Page() { return <DnvCalculatorPage locale="en" />; }
