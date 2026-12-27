import { pageMeta } from "@/components/site/Shell";
import { LegalPage } from "@/components/site/TextPages";
import { legal } from "@/lib/legal";

export const metadata = pageMeta("es", "/privacy", legal.privacy.es.title);

export default function Page() {
  return <LegalPage lang="es" kind="privacy" />;
}
