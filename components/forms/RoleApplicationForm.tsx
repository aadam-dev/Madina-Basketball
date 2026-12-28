"use client";

import { useRef, useState } from "react";
import {
  AREAS,
  COACH_SESSIONS,
  MANAGEMENT_AREAS,
  POLICY_VERSION,
  VOLUNTEER_HELP,
  type ConsentKey,
} from "@/lib/forms/policies";
import { fieldErrors, roleApplicationSchema } from "@/lib/forms/schemas";
import { useI18n } from "@/lib/i18n/client";
import { localizeErrors } from "@/lib/forms/localizeErrors";
import {
  ChoiceList,
  ConsentGroup,
  Field,
  FormBanner,
  Guide,
  SelectInput,
  SuccessPanel,
  TextArea,
  TextInput,
  toneClasses,
} from "./controls";
import { FormShell } from "./FormShell";

type Role = "volunteer" | "coach" | "management";

export default function RoleApplicationForm({ role }: { role: Role }) {
  const { t } = useI18n();
  const tf = t.forms.role;
  const tc = t.forms.common;
  const ROLE_COPY: Record<Role, { title: string; subtitle: string }> = {
    volunteer: { title: tf.volunteerTitle, subtitle: tf.volunteerSubtitle },
    coach: { title: tf.coachTitle, subtitle: tf.coachSubtitle },
    management: { title: tf.managementTitle, subtitle: tf.managementSubtitle },
  };
  const tone = "light" as const;
  const styles = toneClasses(tone);
  const startedAt = useRef(Date.now());
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    area: "",
    area_other: "",
    volunteer_help: [] as string[],
    volunteer_availability: "",
    coaching_experience: "",
    sessions_available: "",
    reference_name: "",
    reference_phone: "",
    management_areas: [] as string[],
    weekly_commitment: "",
    message: "",
    consents: { rules: false, privacy: false } as Partial<Record<ConsentKey, boolean>>,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit() {
    setFormError("");
    const payload = {
      role,
      ...form,
      consents: (["rules", "privacy"] as ConsentKey[]).map((key) => ({
        key,
        required: true,
        accepted: form.consents[key] === true,
        policy_version: POLICY_VERSION,
      })),
      website,
      started_at: startedAt.current,
    };
    const parsed = roleApplicationSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(localizeErrors(t.forms.errors, fieldErrors(parsed.error)));
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(localizeErrors(t.forms.errors, data.fieldErrors || {}));
        setFormError(data.error || tf.saveError);
        return;
      }
      setDone(true);
    } catch {
      setFormError(tc.serverUnreachable);
    } finally {
      setPending(false);
    }
  }

  const copy = ROLE_COPY[role];

  if (done) {
    return (
      <FormShell tone={tone} title={tf.successTitle} subtitle={tf.successSubtitle}>
        <SuccessPanel
          tone={tone}
          title={tf.successTitle}
          body={tf.successBody}
        />
      </FormShell>
    );
  }

  return (
    <FormShell tone={tone} title={copy.title} subtitle={copy.subtitle}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <input
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
        <Field tone={tone} label={tc.fullName} htmlFor="full_name" required error={errors.full_name}>
          <TextInput
            tone={tone}
            id="full_name"
            value={form.full_name}
            onChange={(event) => set("full_name", event.target.value)}
          />
        </Field>
        <Field tone={tone} label={tc.phone} htmlFor="phone" required error={errors.phone}>
          <TextInput
            tone={tone}
            id="phone"
            inputMode="tel"
            placeholder={tc.phonePlaceholder}
            value={form.phone}
            onChange={(event) => set("phone", event.target.value)}
          />
        </Field>
        <Field tone={tone} label={tc.email} htmlFor="email" error={errors.email}>
          <TextInput
            tone={tone}
            id="email"
            type="email"
            value={form.email}
            onChange={(event) => set("email", event.target.value)}
          />
        </Field>
        <Field tone={tone} label={t.forms.register.area} htmlFor="area" error={errors.area}>
          <SelectInput tone={tone} id="area" value={form.area} onChange={(event) => set("area", event.target.value)}>
            <option value="">{tf.areaOptional}</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {t.forms.labels.areas[area] ?? area}
              </option>
            ))}
          </SelectInput>
        </Field>
        {form.area === "Other" ? (
          <Field tone={tone} label={tf.whichArea} htmlFor="area_other" required error={errors.area_other}>
            <TextInput
              tone={tone}
              id="area_other"
              value={form.area_other}
              onChange={(event) => set("area_other", event.target.value)}
            />
          </Field>
        ) : null}

        {role === "volunteer" ? (
          <>
            <Guide tone={tone}>{tf.volunteerGuide}</Guide>
            <Field tone={tone} label={tf.helpHow} required error={errors.volunteer_help}>
              <ChoiceList
                tone={tone}
                multiple
                value={form.volunteer_help}
                onChange={(value) => set("volunteer_help", value as string[])}
                options={VOLUNTEER_HELP.map((item) => ({
                  value: item,
                  label: t.forms.labels.volunteerHelp[item] ?? item,
                }))}
              />
            </Field>
            <Field
              tone={tone}
              label={tf.availability}
              htmlFor="volunteer_availability"
              error={errors.volunteer_availability}
            >
              <TextInput
                tone={tone}
                id="volunteer_availability"
                placeholder={tf.availabilityPlaceholder}
                value={form.volunteer_availability}
                onChange={(event) => set("volunteer_availability", event.target.value)}
              />
            </Field>
          </>
        ) : null}

        {role === "coach" ? (
          <>
            <Guide tone={tone}>{tf.coachGuide}</Guide>
            <Field
              tone={tone}
              label={tf.coachExperience}
              htmlFor="coaching_experience"
              required
              error={errors.coaching_experience}
            >
              <TextArea
                tone={tone}
                id="coaching_experience"
                value={form.coaching_experience}
                onChange={(event) => set("coaching_experience", event.target.value)}
              />
            </Field>
            <Field tone={tone} label={tf.whenCoach} required error={errors.sessions_available}>
              <ChoiceList
                tone={tone}
                value={form.sessions_available}
                onChange={(value) => set("sessions_available", value as string)}
                options={COACH_SESSIONS.map((item) => ({
                  value: item,
                  label: t.forms.labels.coachSessions[item] ?? item,
                }))}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field tone={tone} label={tf.referenceName} htmlFor="reference_name" error={errors.reference_name}>
                <TextInput
                  tone={tone}
                  id="reference_name"
                  value={form.reference_name}
                  onChange={(event) => set("reference_name", event.target.value)}
                />
              </Field>
              <Field tone={tone} label={tf.referencePhone} htmlFor="reference_phone" error={errors.reference_phone}>
                <TextInput
                  tone={tone}
                  id="reference_phone"
                  inputMode="tel"
                  value={form.reference_phone}
                  onChange={(event) => set("reference_phone", event.target.value)}
                />
              </Field>
            </div>
          </>
        ) : null}

        {role === "management" ? (
          <>
            <Guide tone={tone}>{tf.mgmtGuide}</Guide>
            <Field tone={tone} label={tf.whereHelp} required error={errors.management_areas}>
              <ChoiceList
                tone={tone}
                multiple
                value={form.management_areas}
                onChange={(value) => set("management_areas", value as string[])}
                options={MANAGEMENT_AREAS.map((item) => ({
                  value: item,
                  label: t.forms.labels.managementAreas[item] ?? item,
                }))}
              />
            </Field>
            <Field
              tone={tone}
              label={tf.weeklyCommitment}
              htmlFor="weekly_commitment"
              error={errors.weekly_commitment}
              hint={tf.weeklyHint}
            >
              <TextInput
                tone={tone}
                id="weekly_commitment"
                placeholder={tf.weeklyPlaceholder}
                value={form.weekly_commitment}
                onChange={(event) => set("weekly_commitment", event.target.value)}
              />
            </Field>
          </>
        ) : null}

        <Field tone={tone} label={tf.anythingElse} htmlFor="message" error={errors.message}>
          <TextArea
            tone={tone}
            id="message"
            value={form.message}
            onChange={(event) => set("message", event.target.value)}
          />
        </Field>
        <ConsentGroup
          tone={tone}
          errors={errors}
          value={form.consents}
          onChange={(key, accepted) => set("consents", { ...form.consents, [key]: accepted })}
          items={[
            { key: "rules", required: true, sentence: tf.consentRules },
            {
              key: "privacy",
              required: true,
              sentence: tf.consentPrivacy,
            },
          ]}
        />
        {formError ? <FormBanner tone={tone} message={formError} /> : null}
        <button type="submit" className={styles.button} disabled={pending}>
          {pending ? tc.sending : tf.submit}
        </button>
      </form>
    </FormShell>
  );
}
