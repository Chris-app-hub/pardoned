import { pageMeta } from "@/components/site/Shell";
import { LegalPage } from "@/components/site/TextPages";
import { legal } from "@/lib/legal";

export const metadata = pageMeta("en", "/privacy", legal.privacy.en.title);

export default function Page() {
  return <LegalPage lang="en" kind="privacy" />;
}
