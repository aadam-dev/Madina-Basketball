"use client";

import { useRef, useState } from "react";
import { isWithinNextDay } from "@/lib/forms/phone";
import { BOOKING_PURPOSES, DURATIONS, POLICY_VERSION, TIME_SLOTS } from "@/lib/forms/policies";
import { bookingSchema, fieldErrors } from "@/lib/forms/schemas";
import { useI18n } from "@/lib/i18n/client";
import { localizeErrors } from "@/lib/forms/localizeErrors";
import {
  ChoiceList,
  ConsentGroup,
  Field,
  FormBanner,
  Guide,
  SuccessPanel,
  TextArea,
  TextInput,
  toneClasses,
} from "./controls";
import { FormShell } from "./FormShell";

export default function BookForm() {
  const { t } = useI18n();
  const tf = t.forms.book;
  const tc = t.forms.common;
  const tone = "light" as const;
  const styles = toneClasses(tone);
  const startedAt = useRef(Date.now());
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    organisation: "",
    booking_date: "",
    time_slot: "",
    duration: "",
    purpose: "",
    participants: "10",
    details: "",
    rules: false,
    privacy: false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit() {
    setFormError("");
    const payload = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      organisation: form.organisation,
      booking_date: form.booking_date,
      time_slot: form.time_slot,
      duration: form.duration,
      purpose: form.purpose,
      participants: form.participants,
      details: form.details,
      consents: [
        { key: "rules", required: true, accepted: form.rules, policy_version: POLICY_VERSION },
        { key: "privacy", required: true, accepted: form.privacy, policy_version: POLICY_VERSION },
      ],
      website,
      started_at: startedAt.current,
    };
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(localizeErrors(t.forms.errors, fieldErrors(parsed.error)));
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/bookings", {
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

  const soon = form.booking_date ? isWithinNextDay(form.booking_date) : false;

  return (
    <FormShell tone={tone} title={tf.title} subtitle={tf.subtitle}>
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} />
      <Field tone={tone} label={tc.name} htmlFor="name" required error={errors.name}>
        <TextInput tone={tone} id="name" value={form.name} onChange={(event) => set("name", event.target.value)} />
      </Field>
      <Field tone={tone} label={tc.phone} htmlFor="phone" required error={errors.phone}>
        <TextInput tone={tone} id="phone" inputMode="tel" placeholder={tc.phonePlaceholder} value={form.phone} onChange={(event) => set("phone", event.target.value)} />
      </Field>
      <Field tone={tone} label={tc.email} htmlFor="email" error={errors.email}>
        <TextInput tone={tone} id="email" type="email" value={form.email} onChange={(event) => set("email", event.target.value)} />
      </Field>
      <Field tone={tone} label={tf.organisation} htmlFor="organisation" error={errors.organisation}>
        <TextInput tone={tone} id="organisation" value={form.organisation} onChange={(event) => set("organisation", event.target.value)} />
      </Field>
      <Field tone={tone} label={tf.date} htmlFor="booking_date" required error={errors.booking_date}>
        <TextInput tone={tone} id="booking_date" type="date" value={form.booking_date} onChange={(event) => set("booking_date", event.target.value)} />
      </Field>
      {soon ? (
        <Guide tone={tone}>{tf.soonGuide}</Guide>
      ) : null}
      <Field tone={tone} label={tf.timeSlot} required error={errors.time_slot}>
        <ChoiceList tone={tone} value={form.time_slot} onChange={(value) => set("time_slot", value as string)} options={TIME_SLOTS.map((slot) => ({ value: slot, label: t.forms.labels.timeSlots[slot] ?? slot }))} />
      </Field>
      <Field tone={tone} label={tf.duration} required error={errors.duration}>
        <ChoiceList tone={tone} value={form.duration} onChange={(value) => set("duration", value as string)} options={DURATIONS.map((item) => ({ value: item, label: t.forms.labels.durations[item] ?? item }))} />
      </Field>
      <Field tone={tone} label={tf.purpose} required error={errors.purpose}>
        <ChoiceList tone={tone} value={form.purpose} onChange={(value) => set("purpose", value as string)} options={BOOKING_PURPOSES.map((item) => ({ value: item, label: t.forms.labels.purposes[item] ?? item }))} />
      </Field>
      <Field tone={tone} label={tf.participants} htmlFor="participants" required error={errors.participants}>
        <TextInput tone={tone} id="participants" type="number" min={1} value={form.participants} onChange={(event) => set("participants", event.target.value)} />
      </Field>
      <Field tone={tone} label={tf.details} htmlFor="details" error={errors.details}>
        <TextArea tone={tone} id="details" value={form.details} onChange={(event) => set("details", event.target.value)} />
      </Field>
      <ConsentGroup
        tone={tone}
        errors={errors}
        value={{ rules: form.rules, privacy: form.privacy }}
        onChange={(key, accepted) => {
          if (key === "rules") set("rules", accepted);
          if (key === "privacy") set("privacy", accepted);
        }}
        items={[
          { key: "rules", required: true, sentence: tf.consentRules },
          { key: "privacy", required: true, sentence: tf.consentPrivacy },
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
