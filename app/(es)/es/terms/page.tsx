import { pageMeta } from "@/components/site/Shell";
import { LegalPage } from "@/components/site/TextPages";
import { legal } from "@/lib/legal";

export const metadata = pageMeta("es", "/terms", legal.terms.es.title);

export default function Page() {
  return <LegalPage lang="es" kind="terms" />;
}
