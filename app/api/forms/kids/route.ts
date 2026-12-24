import { randomUUID } from "crypto";
import { NextRequest } from "next/server";
import { acceptPublicForm } from "@/lib/forms/accept";
import { KIDS_MONTHLY_FEE_GHS, stampConsents } from "@/lib/forms/policies";
import { kidsEnrollmentSchema } from "@/lib/forms/schemas";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(request: NextRequest) {
  return acceptPublicForm(request, {
    route: "kids",
    schema: kidsEnrollmentSchema,
    save: async (data) => {
      const { children, consents, ...family } = data;
      const familyRef = randomUUID();
      const stamped = stampConsents(consents);
      const rows = children.map((child) => ({
        ...family,
        ...child,
        family_ref: familyRef,
        monthly_fee_ghs: KIDS_MONTHLY_FEE_GHS,
        consents: stamped,
      }));
      const { data: saved, error } = await supabaseAdmin.from("kids_enrollments").insert(rows).select("id");
      if (error || !saved?.length) throw new Error(error?.message || "Save failed");
      return saved[0].id as string;
    },
    alert: (data, id) => {
      const count = data.children.length;
      return {
        // admin_notifications has a CHECK on type; "registration" is an allowed value.
        type: "registration" as const,
        title: "New kids training enrolment",
        message: `${data.guardian_name} enrolled ${count} child${count > 1 ? "ren" : ""} for ${data.sessions_per_week} sessions a week. Open the admin portal.`,
        link: `/admin/kids/${id}`,
      };
    },
  });
}
