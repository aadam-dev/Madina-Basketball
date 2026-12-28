import Link from "next/link";
import { ClipboardList, Users, Dumbbell, Briefcase } from "lucide-react";
import RegisterForm from "@/components/forms/RegisterForm";
import RoleApplicationForm from "@/components/forms/RoleApplicationForm";
import { getMessages } from "@/lib/i18n/server";

const ROLE_META = [
  { id: "player", href: "/join?role=player", icon: Users },
  { id: "volunteer", href: "/join?role=volunteer", icon: ClipboardList },
  { id: "coach", href: "/join?role=coach", icon: Dumbbell },
  { id: "management", href: "/join?role=management", icon: Briefcase },
] as const;

export const metadata = {
  title: "Join Us",
  description:
    "Join Madina Basketball — register to play, volunteer, coach or help run the community court in Libya Quarters, Accra.",
  alternates: { canonical: "/join" },
};

export default function JoinPage({
  searchParams,
}: {
  searchParams: { role?: string };
}) {
  const { t } = getMessages();
  const tp = t.formPages.join;
  const role = searchParams.role || "";
  const active =
    role === "player" || role === "volunteer" || role === "coach" || role === "management"
      ? role
      : null;
  const ROLES = ROLE_META.map((meta, i) => ({ ...meta, title: tp.roles[i].title, body: tp.roles[i].body }));

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#111] via-[#0a0a0a] to-[#1a120c] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 court-lines opacity-40" aria-hidden="true" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#ff6b35]">{tp.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            {tp.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/65">
            {tp.heroText}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {ROLES.map((item) => {
              const Icon = item.icon;
              const selected = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group rounded-2xl border p-5 transition ${
                    selected
                      ? "border-[#ff6b35] bg-[#ff6b35]/10"
                      : "border-white/10 bg-white/[0.03] hover:border-[#ff6b35]/50 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6b35]/15 text-[#ff6b35]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-bold">{item.title}</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-white/60">{item.body}</p>
                </Link>
              );
            })}
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            {!active ? (
              <p className="text-center text-white/45">{tp.choosePrompt}</p>
            ) : null}
            {active === "player" ? <RegisterForm /> : null}
            {active === "volunteer" ? <RoleApplicationForm role="volunteer" /> : null}
            {active === "coach" ? <RoleApplicationForm role="coach" /> : null}
            {active === "management" ? <RoleApplicationForm role="management" /> : null}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-white/40">
            {tp.footerBefore}{" "}
            <Link href="/register" className="text-[#ff6b35] underline underline-offset-2">
              {tp.footerLinkRegister}
            </Link>{" "}
            {tp.footerMid}{" "}
            <Link href="/support" className="text-[#ff6b35] underline underline-offset-2">
              {tp.footerLinkSupport}
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
