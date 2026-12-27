import Shell, { pageMeta } from "@/components/site/Shell";
import "../globals.css";

export const metadata = pageMeta("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="es">{children}</Shell>;
}
