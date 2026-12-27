import Shell, { pageMeta } from "@/components/site/Shell";
import "../globals.css";

export const metadata = pageMeta("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
