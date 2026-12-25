"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CONTACT_METHODS, CONTACT_SUBJECTS, POLICY_VERSION } from "@/lib/forms/policies";
import { contactSchema, fieldErrors } from "@/lib/forms/schemas";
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

export default function ContactForm() {
  const { t } = useI18n();
  const tf = t.forms.contact;
  const tc = t.forms.common;
  const tone = "light" as const;
  const styles = toneClasses(tone);
  const startedAt = useRef(Date.now());
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [branch, setBranch] = useState<"form" | "partnership" | "volunteer">("form");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    preferred_method: "",
    privacy: false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit() {
    setFormError("");
    const payload = {
      ...form,
      consents: [{ key: "privacy", required: true, accepted: form.privacy, policy_version: POLICY_VERSION }],
      website,
      started_at: startedAt.current,
    };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(localizeErrors(t.forms.errors, fieldErrors(parsed.error)));
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/contact", {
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

  return (
    <FormShell tone={tone} title={tf.title} subtitle={tf.subtitle}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (branch === "form") void submit();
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
        <Field tone={tone} label={tc.name} htmlFor="name" required error={errors.name}>
          <TextInput tone={tone} id="name" value={form.name} onChange={(event) => set("name", event.target.value)} />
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
        <Field tone={tone} label={tf.subject} htmlFor="subject" required error={errors.subject}>
          <SelectInput
            tone={tone}
            id="subject"
            value={branch === "partnership" ? "partnership" : branch === "volunteer" ? "volunteer" : form.subject}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "partnership") {
                setBranch("partnership");
                return;
              }
              if (value === "volunteer") {
                setBranch("volunteer");
                return;
              }
              setBranch("form");
              set("subject", value);
            }}
          >
            <option value="">{tc.choose}</option>
            {CONTACT_SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {t.forms.labels.subjects[subject] ?? subject}
              </option>
            ))}
            <option value="volunteer">{tf.subjectVolunteer}</option>
            <option value="partnership">{tf.subjectPartnership}</option>
          </SelectInput>
        </Field>

        {branch === "partnership" ? (
          <Guide tone={tone}>
            {tf.guidePartnership}{" "}
            <Link href="/support" className={styles.link}>
              {tf.linkSupport}
            </Link>
            .
          </Guide>
        ) : null}

        {branch === "volunteer" ? (
          <Guide tone={tone}>
            {tf.guideVolunteer}{" "}
            <Link href="/join" className={styles.link}>
              {tf.linkJoin}
            </Link>
            .
          </Guide>
        ) : null}

        {branch === "form" ? (
          <>
            <Field tone={tone} label={tc.email} htmlFor="email" error={errors.email} hint={tf.emailHint}>
              <TextInput
                tone={tone}
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => set("email", event.target.value)}
              />
            </Field>
            <Field tone={tone} label={tf.replyHow} required error={errors.preferred_method}>
              <ChoiceList
                tone={tone}
                value={form.preferred_method}
                onChange={(value) => set("preferred_method", value as string)}
                options={CONTACT_METHODS.map((method) => ({ value: method, label: t.forms.labels.methods[method] ?? method }))}
              />
            </Field>
            <Field tone={tone} label={tc.message} htmlFor="message" required error={errors.message}>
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
              value={{ privacy: form.privacy }}
              onChange={(_key, accepted) => set("privacy", accepted)}
              items={[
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
          </>
        ) : null}
      </form>
    </FormShell>
  );
}
