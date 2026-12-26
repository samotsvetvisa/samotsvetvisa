import type { Metadata } from "next";
import { GlobalTalentCheckPage } from "../components/GlobalTalentCheckPage";
import { pageMetadata } from "../site";

export const metadata: Metadata = pageMetadata({ title: "Проверка документов на Global Talent: 10 вопросов", description: "Десять вопросов по 51 отказу Tech Nation. В конце одно слабое место в документах на Global Talent и три шага к нему. Бесплатно, без почты.", path: "/global-talent-check", image: "/og-global-talent-check.png" });

export default function Page() { return <GlobalTalentCheckPage />; }
