"use client";

import { useRef, useState } from "react";
import { POLICY_VERSION, SUPPORT_CONTACT, SUPPORT_INTENTS, SUPPORT_KINDS } from "@/lib/forms/policies";
import { fieldErrors, supportSchema } from "@/lib/forms/schemas";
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

export default function SupportForm({ initialLighting = false }: { initialLighting?: boolean }) {
  const { t } = useI18n();
  const tf = t.forms.support;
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
    organisation: "",
    phone: "",
    email: "",
    preferred_contact: "",
    kinds: initialLighting ? ["lighting"] : ([] as string[]),
    intent: "",
    lighting_note: "",
    item_description: "",
    quantity: "",
    cash_amount: "",
    message: "",
    privacy: false,
    recognition: false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const wantsGear = form.kinds.some((kind) => kind === "balls" || kind === "jerseys" || kind === "equipment");

  async function submit() {
    setFormError("");
    const payload = {
      name: form.name,
      organisation: form.organisation,
      phone: form.phone,
      email: form.email,
      preferred_contact: form.preferred_contact,
      kinds: form.kinds,
      intent: form.intent,
      lighting_note: form.lighting_note,
      item_description: form.item_description,
      quantity: form.quantity,
      cash_amount: form.cash_amount,
      message: form.message,
      consents: [
        { key: "privacy", required: true, accepted: form.privacy, policy_version: POLICY_VERSION },
        { key: "recognition", required: false, accepted: form.recognition, policy_version: POLICY_VERSION },
      ],
      website,
      started_at: startedAt.current,
    };
    const parsed = supportSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(localizeErrors(t.forms.errors, fieldErrors(parsed.error)));
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/support", {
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
        void submit();
      }}
    >
      <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} />
      <Field tone={tone} label={tc.name} htmlFor="name" required error={errors.name}>
        <TextInput tone={tone} id="name" value={form.name} onChange={(event) => set("name", event.target.value)} />
      </Field>
      <Field tone={tone} label={tc.organisation} htmlFor="organisation" error={errors.organisation}>
        <TextInput tone={tone} id="organisation" value={form.organisation} onChange={(event) => set("organisation", event.target.value)} />
      </Field>
      <Field tone={tone} label={tc.phone} htmlFor="phone" required error={errors.phone}>
        <TextInput tone={tone} id="phone" inputMode="tel" placeholder={tc.phonePlaceholder} value={form.phone} onChange={(event) => set("phone", event.target.value)} />
      </Field>
      <Field tone={tone} label={tc.email} htmlFor="email" error={errors.email}>
        <TextInput tone={tone} id="email" type="email" value={form.email} onChange={(event) => set("email", event.target.value)} />
      </Field>
      <Field tone={tone} label={tf.replyHow} required error={errors.preferred_contact}>
        <ChoiceList
          tone={tone}
          value={form.preferred_contact}
          onChange={(value) => set("preferred_contact", value as string)}
          options={SUPPORT_CONTACT.map((item) => ({
            value: item,
            label: t.forms.labels.supportContact[item] ?? item,
          }))}
        />
      </Field>
      <Field tone={tone} label={tf.supportWhat} required error={errors.kinds}>
        <ChoiceList
          tone={tone}
          multiple
          value={form.kinds}
          onChange={(value) => set("kinds", value as string[])}
          options={SUPPORT_KINDS.map((kind) => ({ value: kind, label: t.forms.labels.supportKinds[kind] ?? kind }))}
        />
      </Field>
      <Field tone={tone} label={tf.helpHow} required error={errors.intent}>
        <ChoiceList
          tone={tone}
          value={form.intent}
          onChange={(value) => set("intent", value as string)}
          options={SUPPORT_INTENTS.map((intent) => ({ value: intent, label: t.forms.labels.supportIntents[intent] ?? intent }))}
        />
      </Field>
      {form.kinds.includes("lighting") && (
        <>
          <Guide tone={tone}>{tf.lightingGuide}</Guide>
          <Field tone={tone} label={tf.lightingNote} htmlFor="lighting_note" error={errors.lighting_note}>
            <TextArea tone={tone} id="lighting_note" value={form.lighting_note} onChange={(event) => set("lighting_note", event.target.value)} />
          </Field>
        </>
      )}
      {wantsGear && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field tone={tone} label={tf.item} htmlFor="item_description" error={errors.item_description} hint={tf.itemHint}>
            <TextInput tone={tone} id="item_description" value={form.item_description} onChange={(event) => set("item_description", event.target.value)} />
          </Field>
          <Field tone={tone} label={tf.quantity} htmlFor="quantity" error={errors.quantity}>
            <TextInput tone={tone} id="quantity" inputMode="numeric" value={form.quantity} onChange={(event) => set("quantity", event.target.value)} />
          </Field>
        </div>
      )}
      {form.kinds.includes("cash") && (
        <>
          <Guide tone={tone}>{tf.cashGuide}</Guide>
          <Field tone={tone} label={tf.cashAmount} htmlFor="cash_amount" error={errors.cash_amount}>
            <TextInput tone={tone} id="cash_amount" inputMode="decimal" value={form.cash_amount} onChange={(event) => set("cash_amount", event.target.value)} />
          </Field>
        </>
      )}
      <Field tone={tone} label={tc.message} htmlFor="message" error={errors.message}>
        <TextArea tone={tone} id="message" value={form.message} onChange={(event) => set("message", event.target.value)} />
      </Field>
      <ConsentGroup
        tone={tone}
        errors={errors}
        value={{ privacy: form.privacy, recognition: form.recognition }}
        onChange={(key, accepted) => {
          if (key === "privacy") set("privacy", accepted);
          if (key === "recognition") set("recognition", accepted);
        }}
        items={[
          { key: "privacy", required: true, sentence: tf.consentPrivacy },
          { key: "recognition", required: false, sentence: tf.consentRecognition },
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
