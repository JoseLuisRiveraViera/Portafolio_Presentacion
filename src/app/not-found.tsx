import Link from "next/link";
import { ArrowDownRight, ArrowLeft } from "lucide-react";
import { getLocale } from "@/lib/server-locale";
import { messages } from "@/lib/messages";

export default async function NotFound() {
  const locale = await getLocale();
  const t = messages[locale];

  return (
    <main className="not-found">
      <div className="not-found-inner">
        <Link href="/" className="wordmark" aria-label={t.navigation.home}>JLRV<span>.dev</span></Link>
        <p className="not-found-code" aria-hidden="true">4<span>0</span>4</p>
        <h1>{t.notFound.title}</h1>
        <p className="not-found-text">{t.notFound.description}</p>
        <div className="not-found-actions">
          <Link href="/" className="primary-link"><ArrowLeft size={18} aria-hidden="true" /> {t.notFound.home}</Link>
          <Link href="/#projects" className="secondary-link">{t.notFound.projects} <ArrowDownRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}
