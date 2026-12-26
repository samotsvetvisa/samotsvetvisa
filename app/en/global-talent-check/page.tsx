import type { Metadata } from "next";
import { GlobalTalentCheckPage } from "../../components/GlobalTalentCheckPage";
import { pageMetadata } from "../../site";

export const metadata: Metadata = pageMetadata({ title: "Global Talent document check: 10 questions", description: "Ten questions built on 51 Tech Nation refusals. You see one weak point in your Global Talent documents and three steps to fix it. Free, no email.", path: "/en/global-talent-check", image: "/og-global-talent-check-en.png", locale: "en" });

export default function Page() { return <GlobalTalentCheckPage locale="en" />; }
