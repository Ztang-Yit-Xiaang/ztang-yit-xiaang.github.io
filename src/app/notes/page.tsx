import type { Metadata } from "next";
import { NotesPage } from "@/components/portfolio-pages";
import { languageAlternates } from "@/lib/i18n";
export const metadata: Metadata = { title: "Math in motion | Ztang Yit Xiaang", description: "Interactive proofs, first and second order optimization, Transformers, generative models and reinforcement learning with step-by-step figures.", alternates: languageAlternates("en","/notes/") };
export default function Page() { return <NotesPage />; }
