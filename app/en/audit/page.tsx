import type { Metadata } from "next";
import { AuditPage } from "../../components/AuditPage";
import { pageMetadata } from "../../site";

export const metadata: Metadata = pageMetadata({ title: "UK Global Talent case audit", description: "A pre-filing review of a UK Global Talent digital technology case: a written conclusion in five working days, a gap table and a plan.", path: "/en/audit", locale: "en" });

export default function Page() { return <AuditPage locale="en" />; }
