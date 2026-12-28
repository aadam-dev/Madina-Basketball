"use client";

import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { ageFromDob } from "@/lib/forms/phone";
import {
  AREAS,
  HEARD_FROM,
  KIDS_MAX_AGE,
  KIDS_MAX_CHILDREN,
  KIDS_MIN_AGE,
  KIDS_MONTHLY_FEE_GHS,
  KIDS_SLOTS,
  KIDS_SLOT_LABELS,
  POLICY_VERSION,
} from "@/lib/forms/policies";
import { fieldErrors, kidsEnrollmentSchema } from "@/lib/forms/schemas";
import { useI18n } from "@/lib/i18n/client";
import { localizeErrors } from "@/lib/forms/localizeErrors";
import {
  ChoiceList,
  ConsentGroup,
  Field,
  FormBanner,
  Guide,
  SegmentedChoice,
  SelectInput,
  SuccessPanel,
  TextArea,
  TextInput,
  toneClasses,
} from "./controls";
import { FormShell } from "./FormShell";

const tone = "light" as const;

type Child = {
  child_name: string;
  child_dob: string;
  child_gender: string;
  school: string;
  experience: string;
  medical_notes: string;
};

const emptyChild = (): Child => ({
  child_name: "",
  child_dob: "",
  child_gender: "",
  school: "",
  experience: "",
  medical_notes: "",
});

export default function KidsEnrollForm() {
  const { t } = useI18n();
  const tf = t.forms.kids;
  const tc = t.forms.common;
  const RELATIONSHIP_OPTIONS = [
    { value: "parent", label: tf.relParent },
    { value: "guardian", label: tf.relGuardian },
    { value: "sibling", label: tf.relSibling },
    { value: "other", label: tf.relOther },
  ];
  const HEARD_LABELS: Record<(typeof HEARD_FROM)[number], string> = {
    friend: tf.heardFriend,
    social: tf.heardSocial,
    event: tf.heardEvent,
    school: tf.heardSchool,
    other: tf.heardOther,
  };
  const STEPS = tf.steps;
  const styles = toneClasses(tone);
  const startedAt = useRef(Date.now());
  const top = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [children, setChildren] = useState<Child[]>([emptyChild()]);
  const [form, setForm] = useState({
    guardian_name: "",
    guardian_relationship: "parent",
    guardian_phone: "",
    guardian_whatsapp: "",
    guardian_email: "",
    area: "",
    area_other: "",
    emergency_name: "",
    emergency_phone: "",
    pickup_names: "",
    sessions_per_week: "2",
    preferred_slots: [] as string[],
    heard_from: "",
    notes: "",
    guardian: false,
    rules: false,
    privacy: false,
    photo: false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function setChild(index: number, key: keyof Child, value: string) {
    setChildren((current) => current.map((child, i) => (i === index ? { ...child, [key]: value } : child)));
  }

  function payload() {
    return {
      ...form,
      sessions_per_week: Number(form.sessions_per_week),
      children,
      consents: [
        { key: "guardian", required: true, accepted: form.guardian, policy_version: POLICY_VERSION },
        { key: "rules", required: true, accepted: form.rules, policy_version: POLICY_VERSION },
        { key: "privacy", required: true, accepted: form.privacy, policy_version: POLICY_VERSION },
        { key: "photo", required: false, accepted: form.photo, policy_version: POLICY_VERSION },
      ],
      website,
      started_at: startedAt.current,
    };
  }

  /** Map nested child errors ("children.0.child_name") to flat keys the fields read. */
  function collectErrors() {
    const parsed = kidsEnrollmentSchema.safeParse(payload());
    if (parsed.success) return {};
    const flat = fieldErrors(parsed.error);
    for (const issue of parsed.error.issues) {
      if (issue.path[0] === "children" && typeof issue.path[1] === "number" && typeof issue.path[2] === "string") {
        const key = `child_${issue.path[1]}_${issue.path[2].replace("child_", "")}`;
        if (!flat[key]) flat[key] = issue.message;
      }
    }
    if (Object.keys(flat).some((key) => key.startsWith("child_"))) delete flat.children;
    return localizeErrors(t.forms.errors, flat);
  }

  const STEP_FIELDS: ((key: string) => boolean)[] = [
    (key) => key.startsWith("child_") || key === "children",
    (key) => ["guardian_name", "guardian_relationship", "guardian_phone", "guardian_whatsapp", "guardian_email", "area", "area_other", "emergency_name", "emergency_phone", "pickup_names"].includes(key),
    (key) => ["sessions_per_week", "preferred_slots", "heard_from", "notes"].includes(key),
    () => true,
  ];

  function goNext() {
    const all = collectErrors();
    const mine = Object.fromEntries(Object.entries(all).filter(([key]) => STEP_FIELDS[step](key)));
    setErrors(mine);
    if (Object.keys(mine).length > 0) return;
    setStep((current) => current + 1);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit() {
    setFormError("");
    const all = collectErrors();
    if (Object.keys(all).length > 0) {
      setErrors(all);
      const firstStep = STEP_FIELDS.findIndex((match) => Object.keys(all).some(match));
      if (firstStep >= 0 && firstStep < step) setStep(firstStep);
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/kids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload()),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(localizeErrors(t.forms.errors, data.fieldErrors || {}));
        setFormError(data.error || tf.saveError);
        return;
      }
      setDone(true);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setFormError(tc.serverUnreachable);
    } finally {
      setPending(false);
    }
  }

  const total = KIDS_MONTHLY_FEE_GHS * children.length;

  if (done) {
    const names = children.map((child) => child.child_name.trim().split(" ")[0]).join(" & ");
    const many = children.length > 1;
    return (
      <div ref={top} className="scroll-mt-24">
        <FormShell tone={tone} title={many ? tf.signedUpMany.replace("{names}", names) : tf.signedUpOne.replace("{names}", names)} subtitle={tf.successSubtitle}>
          <SuccessPanel
            tone={tone}
            title={many ? tf.signedUpMany.replace("{names}", names) : tf.signedUpOne.replace("{names}", names)}
            body={(many ? tf.bodyMany : tf.bodyOne).replace("{total}", String(total))}
          />
        </FormShell>
      </div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-24">
      <FormShell
        tone={tone}
        title={tf.title}
        subtitle={tf.subtitle}
        steps={STEPS}
        activeStep={step}
      >
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (step < STEPS.length - 1) goNext();
            else void submit();
          }}
        >
          <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(event) => setWebsite(event.target.value)} />

          {step === 0 ? (
            <>
              {children.map((child, index) => {
                const age = child.child_dob ? ageFromDob(child.child_dob) : null;
                return (
                  <fieldset key={index} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <legend className="text-sm font-bold text-white">
                        {children.length > 1 ? tf.childN.replace("{n}", String(index + 1)) : tf.yourChild}
                      </legend>
                      {children.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => setChildren((current) => current.filter((_, i) => i !== index))}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-white/50 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" /> {tc.remove}
                        </button>
                      ) : null}
                    </div>
                    <Field tone={tone} label={tf.childName} htmlFor={`child_${index}_name`} required error={errors[`child_${index}_name`]}>
                      <TextInput tone={tone} id={`child_${index}_name`} value={child.child_name} onChange={(event) => setChild(index, "child_name", event.target.value)} />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        tone={tone}
                        label={tf.dob}
                        htmlFor={`child_${index}_dob`}
                        required
                        hint={age !== null ? tf.yearsOld.replace("{n}", String(age)) : tf.agesRange.replace("{min}", String(KIDS_MIN_AGE)).replace("{max}", String(KIDS_MAX_AGE))}
                        error={errors[`child_${index}_dob`]}
                      >
                        <TextInput tone={tone} id={`child_${index}_dob`} type="date" value={child.child_dob} onChange={(event) => setChild(index, "child_dob", event.target.value)} />
                      </Field>
                      <Field tone={tone} label={tf.boyOrGirl} required error={errors[`child_${index}_gender`]}>
                        <SegmentedChoice
                          tone={tone}
                          value={child.child_gender}
                          onChange={(value) => setChild(index, "child_gender", value)}
                          options={[
                            { value: "male", label: tf.boy },
                            { value: "female", label: tf.girl },
                          ]}
                        />
                      </Field>
                    </div>
                    <Field tone={tone} label={tf.school} htmlFor={`child_${index}_school`} hint={tf.schoolHint}>
                      <TextInput tone={tone} id={`child_${index}_school`} value={child.school} onChange={(event) => setChild(index, "school", event.target.value)} />
                    </Field>
                    <Field tone={tone} label={tf.playedBefore} required error={errors[`child_${index}_experience`]}>
                      <ChoiceList
                        tone={tone}
                        columns={3}
                        value={child.experience}
                        onChange={(value) => setChild(index, "experience", value as string)}
                        options={[
                          { value: "never", label: tf.expNever, hint: tf.expNeverHint },
                          { value: "a_little", label: tf.expLittle, hint: tf.expLittleHint },
                          { value: "regular", label: tf.expRegular, hint: tf.expRegularHint },
                        ]}
                      />
                    </Field>
                    <Field
                      tone={tone}
                      label={tf.health}
                      htmlFor={`child_${index}_medical`}
                      hint={tf.healthHint}
                      error={errors[`child_${index}_medical_notes`]}
                    >
                      <TextArea tone={tone} id={`child_${index}_medical`} rows={2} value={child.medical_notes} onChange={(event) => setChild(index, "medical_notes", event.target.value)} />
                    </Field>
                  </fieldset>
                );
              })}
              {children.length < KIDS_MAX_CHILDREN ? (
                <button
                  type="button"
                  onClick={() => setChildren((current) => [...current, emptyChild()])}
                  className={`${styles.secondary} gap-2`}
                >
                  <Plus className="h-4 w-4" /> {tf.addChild}
                </button>
              ) : null}
              {errors.children ? <p className={styles.error}>{errors.children}</p> : null}
            </>
          ) : null}

          {step === 1 ? (
            <>
              <Field tone={tone} label={tf.yourName} htmlFor="guardian_name" required error={errors.guardian_name}>
                <TextInput tone={tone} id="guardian_name" autoComplete="name" value={form.guardian_name} onChange={(event) => set("guardian_name", event.target.value)} />
              </Field>
              <Field tone={tone} label={tf.youAre} required error={errors.guardian_relationship}>
                <ChoiceList tone={tone} columns={4} value={form.guardian_relationship} onChange={(value) => set("guardian_relationship", value as string)} options={RELATIONSHIP_OPTIONS} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field tone={tone} label={tc.phone} htmlFor="guardian_phone" required error={errors.guardian_phone}>
                  <TextInput tone={tone} id="guardian_phone" inputMode="tel" autoComplete="tel" placeholder={tc.phonePlaceholder} value={form.guardian_phone} onChange={(event) => set("guardian_phone", event.target.value)} />
                </Field>
                <Field tone={tone} label={tf.whatsappDiff} htmlFor="guardian_whatsapp" error={errors.guardian_whatsapp}>
                  <TextInput tone={tone} id="guardian_whatsapp" inputMode="tel" placeholder={tc.phonePlaceholder} value={form.guardian_whatsapp} onChange={(event) => set("guardian_whatsapp", event.target.value)} />
                </Field>
              </div>
              <Field tone={tone} label={tc.email} htmlFor="guardian_email" error={errors.guardian_email}>
                <TextInput tone={tone} id="guardian_email" type="email" autoComplete="email" value={form.guardian_email} onChange={(event) => set("guardian_email", event.target.value)} />
              </Field>
              <Field tone={tone} label={tf.whereLive} required error={errors.area}>
                <ChoiceList tone={tone} value={form.area} onChange={(value) => set("area", value as string)} options={AREAS.map((area) => ({ value: area, label: t.forms.labels.areas[area] ?? area }))} />
              </Field>
              {form.area === "Other" || form.area === "Nearby community" ? (
                <Field tone={tone} label={tf.whichArea} htmlFor="area_other" required error={errors.area_other}>
                  <TextInput tone={tone} id="area_other" value={form.area_other} onChange={(event) => set("area_other", event.target.value)} />
                </Field>
              ) : null}
              <Guide tone={tone}>{tf.emergencyGuide}</Guide>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field tone={tone} label={tf.emergencyName} htmlFor="emergency_name" required error={errors.emergency_name}>
                  <TextInput tone={tone} id="emergency_name" value={form.emergency_name} onChange={(event) => set("emergency_name", event.target.value)} />
                </Field>
                <Field tone={tone} label={tf.emergencyPhone} htmlFor="emergency_phone" required error={errors.emergency_phone}>
                  <TextInput tone={tone} id="emergency_phone" inputMode="tel" placeholder={tc.phonePlaceholder} value={form.emergency_phone} onChange={(event) => set("emergency_phone", event.target.value)} />
                </Field>
              </div>
              <Field
                tone={tone}
                label={tf.pickup}
                htmlFor="pickup_names"
                hint={tf.pickupHint}
                error={errors.pickup_names}
              >
                <TextInput tone={tone} id="pickup_names" value={form.pickup_names} onChange={(event) => set("pickup_names", event.target.value)} />
              </Field>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <Field tone={tone} label={tf.sessionsWeek} required error={errors.sessions_per_week} hint={tf.sessionsHint}>
                <SegmentedChoice
                  tone={tone}
                  value={form.sessions_per_week}
                  onChange={(value) => set("sessions_per_week", value)}
                  options={[
                    { value: "2", label: tf.twoWeek },
                    { value: "3", label: tf.threeWeek },
                  ]}
                />
              </Field>
              <Field tone={tone} label={tf.whichTimes} required error={errors.preferred_slots} hint={tf.whichTimesHint}>
                <ChoiceList
                  tone={tone}
                  multiple
                  columns={3}
                  value={form.preferred_slots}
                  onChange={(value) => set("preferred_slots", value as string[])}
                  options={KIDS_SLOTS.map((slot) => ({ value: slot, label: t.forms.labels.kidsSlots[slot] ?? KIDS_SLOT_LABELS[slot] }))}
                />
              </Field>
              <Field tone={tone} label={tf.heardQ} htmlFor="heard_from">
                <SelectInput tone={tone} id="heard_from" value={form.heard_from} onChange={(event) => set("heard_from", event.target.value)}>
                  <option value="">{tc.chooseOne}</option>
                  {HEARD_FROM.map((item) => (
                    <option key={item} value={item}>{HEARD_LABELS[item]}</option>
                  ))}
                </SelectInput>
              </Field>
              <Field tone={tone} label={tf.anythingElse} htmlFor="notes" hint={tf.anythingHint} error={errors.notes}>
                <TextArea tone={tone} id="notes" rows={3} value={form.notes} onChange={(event) => set("notes", event.target.value)} />
              </Field>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <div className="rounded-2xl border border-[#ff6b35]/30 bg-[#ff6b35]/10 p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm font-semibold text-white">
                    {(children.length > 1 ? tf.summaryChildren : tf.summaryChild)
                      .replace("{count}", String(children.length))
                      .replace("{sessions}", form.sessions_per_week)}
                  </p>
                  <p className="text-2xl font-black text-white">
                    GHS {total}
                    <span className="text-sm font-semibold text-white/55"> {tf.perMonth}</span>
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {tf.noPayToday}
                </p>
              </div>
              <ConsentGroup
                tone={tone}
                errors={errors}
                value={{ guardian: form.guardian, rules: form.rules, privacy: form.privacy, photo: form.photo }}
                onChange={(key, accepted) => {
                  if (key === "guardian" || key === "rules" || key === "privacy" || key === "photo") set(key, accepted);
                }}
                items={[
                  { key: "guardian", required: true, sentence: tf.consentGuardian },
                  { key: "rules", required: true, sentence: tf.consentRules },
                  { key: "privacy", required: true, sentence: tf.consentPrivacy },
                  { key: "photo", required: false, sentence: tf.consentPhoto },
                ]}
              />
            </>
          ) : null}

          {formError ? <FormBanner tone={tone} message={formError} /> : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {step > 0 ? (
              <button type="button" className={styles.secondary} onClick={() => setStep((current) => current - 1)}>
                {tc.back}
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className={styles.button} disabled={pending}>
              {step < STEPS.length - 1 ? tc.continue : pending ? tc.sending : tf.enrolNow}
            </button>
          </div>
        </form>
      </FormShell>
    </div>
  );
}
