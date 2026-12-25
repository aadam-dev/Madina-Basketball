import SupportForm from "@/components/forms/SupportForm";
import Link from "next/link";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Support the Court - Madina Basketball",
  description: "Help fund court lighting, equipment, or a cash gift. Every received gift is accounted for.",
};

export default function SupportPage({
  searchParams,
}: {
  searchParams: { focus?: string };
}) {
  const { t } = getMessages();
  const tp = t.formPages.support;
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <section className="border-b border-white/6 py-16 sm:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{tp.eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-6">
            {tp.title}
          </h1>
          <div className="space-y-4 text-white/70 leading-relaxed">
            <p>
              {tp.intro[0]}{" "}
              <Link href="/transparency" className="text-[#ff6b35] underline underline-offset-2">{tp.transparencyLink}</Link>.
            </p>
            <p>{tp.intro[1]}</p>
            <p>{tp.intro[2]}</p>
            <p>{tp.intro[3]}</p>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-6 lg:px-8 max-w-2xl">
          <div className="bg-[#111] border border-white/8 rounded-2xl p-6 sm:p-8">
            <SupportForm initialLighting={searchParams.focus === "lighting"} />
          </div>
        </div>
      </section>
    </div>
  );
}
