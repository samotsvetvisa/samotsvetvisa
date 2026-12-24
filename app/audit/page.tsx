import type { Metadata } from "next";
import { AuditPage } from "../components/AuditPage";
import { pageMetadata } from "../site";

export const metadata: Metadata = pageMetadata({ title: "Аудит кейса UK Global Talent", description: "Проверка кейса UK Global Talent в digital technology до подачи: письменный вывод за 5 рабочих дней, таблица пробелов и план.", path: "/audit" });

export default function Page() { return <AuditPage />; }
