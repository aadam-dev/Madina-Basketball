import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ageFromDob } from "@/lib/forms/phone";
import { KIDS_STATUSES } from "@/lib/forms/policies";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { EmptyRow, FilterLinks, PageHeader, SetupNotice, StatusBadge, nameLink, tableHead, tableWrap, td, th, tr } from "@/components/admin/IntakeBits";


export default async function KidsPage({ searchParams }: { searchParams: { status?: string } }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  let query = supabaseAdmin
    .from("kids_enrollments")
    .select("id, child_name, child_dob, guardian_name, guardian_phone, sessions_per_week, status, created_at")
    .order("created_at", { ascending: false })
    .limit(300);
  if (searchParams.status) query = query.eq("status", searchParams.status);
  const { data, error } = await query;
  const enrolled = (data || []).filter((row) => row.status === "enrolled").length;

  return (
    <div>
      <PageHeader
        title="Kids training"
        description={`Madina Minis enrolments, one row per child. Call the guardian, book a free trial, then mark enrolled once the first month is paid.${searchParams.status ? "" : ` ${enrolled} enrolled in this list.`}`}
      />
      <FilterLinks base="/admin/kids" current={searchParams.status} options={KIDS_STATUSES} />
      <SetupNotice message={error?.message?.includes("kids_enrollments") ? "The kids table is missing. Run scripts/create-kids-enrollments.sql in the Madina Supabase SQL editor, then reload." : error?.message} />
      <div className={`${tableWrap} overflow-x-auto`}>
        <table className="min-w-full text-sm">
          <thead className={tableHead}>
            <tr>
              <th className={th}>Child</th>
              <th className={th}>Age</th>
              <th className={th}>Guardian</th>
              <th className={th}>Phone</th>
              <th className={th}>Per week</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).map((row) => (
              <tr key={row.id} className={tr}>
                <td className={td}>
                  <Link href={`/admin/kids/${row.id}`} className={nameLink()}>{row.child_name}</Link>
                </td>
                <td className={td}>{ageFromDob(row.child_dob) ?? "—"}</td>
                <td className={td}>{row.guardian_name}</td>
                <td className={td}>{row.guardian_phone}</td>
                <td className={td}>{row.sessions_per_week}</td>
                <td className={td}><StatusBadge status={row.status} /></td>
              </tr>
            ))}
            {!error && (data || []).length === 0 ? <EmptyRow cols={6}>No enrolments yet. Share madinabasketball.com/kids with parents.</EmptyRow> : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
