import { DOWNLOADS } from "@/lib/content";
import { Section } from "@/components/ui/section";
import { ArrowUpRight } from "lucide-react";

export default function DownloadsPage() {
  return (
    <div>
      <Section
        eyebrow="PDFs"
        title="Downloads"
        desc="Relevant brochures and documents for reference"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {DOWNLOADS.map((d) => (
            <a
              key={d.href}
              href={d.href}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-ash/85 hover:text-gold-2 hover:border-gold/30 hover:shadow-glow transition"
            >
              <span>{d.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}
