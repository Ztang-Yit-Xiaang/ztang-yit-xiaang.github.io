"use client";

import { ProjectGallery } from "@/components/projects-portfolio";
import { getResumeData, type Locale } from "@/lib/i18n";

const summaries = [
  "A line-by-line PyTorch translation of OSQP, checked bit for bit against C.",
  "Repairing a trip when conditions change, while keeping commitments visible.",
  "Spending a matrix–vector query budget between approximation and estimation.",
];

export function HomeProjects({ locale = "en" }: { locale?: Locale }) {
  return <ProjectGallery projects={getResumeData(locale).projects.slice(0, summaries.length)}
    summaries={summaries} locale={locale} />;
}
