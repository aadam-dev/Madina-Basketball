import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ageFromDob, formatGhanaPhone } from "@/lib/forms/phone";
import { KIDS_SLOT_LABELS, KIDS_STATUSES } from "@/lib/forms/policies";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { Fact } from "@/components/admin/IntakeBits";
import { ReviewForm } from "@/components/admin/ReviewForm";

const EXPERIENCE: Record<string, string> = {
  never: "Never played",
  a_little: "Played a little",
  regular: "Plays regularly",
};

export default async function KidDetail({ params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const { data: row } = await supabaseAdmin.from("kids_enrollments").select("*").eq("id", params.id).single();
  if (!row) notFound();

  const { data: siblings } = await supabaseAdmin
    .from("kids_enrollments")
    .select("id, child_name")
    .eq("family_ref", row.family_ref)
    .neq("id", row.id);

  const consents = Array.isArray(row.consents) ? row.consents : [];
  const slots = (row.preferred_slots || []).map((slot: string) => KIDS_SLOT_LABELS[slot as keyof typeof KIDS_SLOT_LABELS] || slot).join(", ");

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/admin/kids" className="text-sm font-medium text-slate-500 hover:text-slate-950">Back to kids training</Link>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">{row.child_name}</h1>
        <p className="mt-1 text-sm text-slate-500">
          Age {ageFromDob(row.child_dob) ?? "—"} · {row.sessions_per_week} sessions a week · GHS {row.monthly_fee_ghs} a month
        </p>
      </div>
      {row.medical_notes ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Medical note: {row.medical_notes}
        </p>
      ) : null}
      {(siblings || []).length > 0 ? (
        <p className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
          Same family:{" "}
          {(siblings || []).map((item, index) => (
            <span key={item.id}>
              {index > 0 ? ", " : ""}
              <Link className="font-medium underline" href={`/admin/kids/${item.id}`}>{item.child_name}</Link>
            </span>
          ))}
        </p>
      ) : null}
      <dl className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5">
        <Fact label="Date of birth" value={row.child_dob} />
        <Fact label="Gender" value={row.child_gender} />
        <Fact label="School" value={row.school} />
        <Fact label="Experience" value={EXPERIENCE[row.experience] || row.experience} />
        <Fact label="Guardian" value={`${row.guardian_name} (${row.guardian_relationship})`} />
        <Fact label="Guardian phone" value={formatGhanaPhone(row.guardian_phone)} />
        <Fact label="WhatsApp" value={row.guardian_whatsapp ? formatGhanaPhone(row.guardian_whatsapp) : null} />
        <Fact label="Email" value={row.guardian_email} />
        <Fact label="Area" value={row.area_other || row.area} />
        <Fact label="Emergency contact" value={`${row.emergency_name} · ${formatGhanaPhone(row.emergency_phone)}`} />
        <Fact label="Also allowed to pick up" value={row.pickup_names} />
        <Fact label="Preferred times" value={slots} />
        <Fact label="Photos allowed" value={row.photo_consent ? "Yes" : "No, keep this child out of photos"} />
        <Fact label="Heard from" value={row.heard_from} />
        <Fact label="Notes from guardian" value={row.notes} />
        <Fact label="Agreements" value={consents.map((item: { key: string; accepted: boolean; policy_version?: string }) => `${item.key}: ${item.accepted ? "accepted" : "declined"} (${item.policy_version || ""})`).join("\n")} />
      </dl>
      <ReviewForm endpoint={`/api/admin/kids/${row.id}`} status={row.status} notes={row.admin_notes} options={KIDS_STATUSES} />
    </div>
  );
}
