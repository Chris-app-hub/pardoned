import { notFound } from "next/navigation";

/** Any address that doesn't exist shows not-found.tsx, inside this language's page frame. */
export default function Page() {
  notFound();
}
