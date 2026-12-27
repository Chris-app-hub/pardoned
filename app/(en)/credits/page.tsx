import { pageMeta } from "@/components/site/Shell";
import { CreditsPage } from "@/components/site/TextPages";
import { copy } from "@/lib/copy";

export const metadata = pageMeta("en", "/credits", copy.en.creditsPage.title);

export default function Page() {
  return <CreditsPage lang="en" />;
}
