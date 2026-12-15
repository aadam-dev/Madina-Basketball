"use client";

import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { useLenis } from "lenis/react";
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

const tone = "dark" as const;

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

const RELATIONSHIP_OPTIONS = [
  { value: "parent", label: "Parent" },
  { value: "guardian", label: "Guardian" },
  { value: "sibling", label: "Older sibling" },
  { value: "other", label: "Other family" },
];

const HEARD_LABELS: Record<(typeof HEARD_FROM)[number], string> = {
  friend: "Another parent or friend",
  social: "Social media",
  event: "At a court event",
  school: "School",
  other: "Other",
};

const STEPS = ["Your child", "You", "Sessions", "Agree"];

export default function KidsEnrollForm() {
  const styles = toneClasses(tone);
  const lenis = useLenis();
  const startedAt = useRef(Date.now());
  const top = useRef<HTMLDivElement>(null);

  function scrollToFormTop() {
    if (!top.current) return;
    if (lenis) lenis.scrollTo(top.current);
    else top.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }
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
    return flat;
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
    scrollToFormTop();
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
        setErrors(data.fieldErrors || {});
        setFormError(data.error || "We could not save this enrolment.");
        return;
      }
      setDone(true);
      scrollToFormTop();
    } catch {
      setFormError("We could not reach the server. Try again, or message us on WhatsApp.");
    } finally {
      setPending(false);
    }
  }

  const total = KIDS_MONTHLY_FEE_GHS * children.length;

  if (done) {
    const names = children.map((child) => child.child_name.trim().split(" ")[0]).join(" and ");
    return (
      <div ref={top} className="scroll-mt-24">
        <FormShell tone={tone} title="You're on the list" subtitle="A coach will call you.">
          <SuccessPanel
            tone={tone}
            title={`${names} ${children.length > 1 ? "are" : "is"} signed up`}
            body={`We will call or WhatsApp you within two days to book a free first session. You only pay after that session, if ${children.length > 1 ? "they enjoy it" : "your child enjoys it"}: GHS ${total} a month.`}
          />
        </FormShell>
      </div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-24">
      <FormShell
        tone={tone}
        title="Enrol your child"
        subtitle="For parents and guardians. About three minutes."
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
                        {children.length > 1 ? `Child ${index + 1}` : "Your child"}
                      </legend>
                      {children.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => setChildren((current) => current.filter((_, i) => i !== index))}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-white/50 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" /> Remove
                        </button>
                      ) : null}
                    </div>
                    <Field tone={tone} label="Child's full name" htmlFor={`child_${index}_name`} required error={errors[`child_${index}_name`]}>
                      <TextInput tone={tone} id={`child_${index}_name`} value={child.child_name} onChange={(event) => setChild(index, "child_name", event.target.value)} />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        tone={tone}
                        label="Date of birth"
                        htmlFor={`child_${index}_dob`}
                        required
                        hint={age !== null ? `${age} years old` : `Ages ${KIDS_MIN_AGE} to ${KIDS_MAX_AGE}`}
                        error={errors[`child_${index}_dob`]}
                      >
                        <TextInput tone={tone} id={`child_${index}_dob`} type="date" value={child.child_dob} onChange={(event) => setChild(index, "child_dob", event.target.value)} />
                      </Field>
                      <Field tone={tone} label="Boy or girl" htmlFor={`child_${index}_gender`}>
                        <SelectInput tone={tone} id={`child_${index}_gender`} value={child.child_gender} onChange={(event) => setChild(index, "child_gender", event.target.value)}>
                          <option value="">Prefer not to say</option>
                          <option value="male">Boy</option>
                          <option value="female">Girl</option>
                        </SelectInput>
                      </Field>
                    </div>
                    <Field tone={tone} label="School" htmlFor={`child_${index}_school`} hint="Helps us group classmates and plan around school times.">
                      <TextInput tone={tone} id={`child_${index}_school`} value={child.school} onChange={(event) => setChild(index, "school", event.target.value)} />
                    </Field>
                    <Field tone={tone} label="Has your child played basketball before?" required error={errors[`child_${index}_experience`]}>
                      <ChoiceList
                        tone={tone}
                        columns={3}
                        value={child.experience}
                        onChange={(value) => setChild(index, "experience", value as string)}
                        options={[
                          { value: "never", label: "Never", hint: "Total beginner, perfect" },
                          { value: "a_little", label: "A little", hint: "School or street games" },
                          { value: "regular", label: "Regularly", hint: "Plays most weeks" },
                        ]}
                      />
                    </Field>
                    <Field
                      tone={tone}
                      label="Health, allergies or anything coaches should know"
                      htmlFor={`child_${index}_medical`}
                      hint="Asthma, sickle cell, allergies, glasses, a recent injury, or if they are shy. Only coaches see this."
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
                  <Plus className="h-4 w-4" /> Add a brother or sister
                </button>
              ) : null}
              {errors.children ? <p className={styles.error}>{errors.children}</p> : null}
            </>
          ) : null}

          {step === 1 ? (
            <>
              <Field tone={tone} label="Your full name" htmlFor="guardian_name" required error={errors.guardian_name}>
                <TextInput tone={tone} id="guardian_name" autoComplete="name" value={form.guardian_name} onChange={(event) => set("guardian_name", event.target.value)} />
              </Field>
              <Field tone={tone} label="You are the child's" required error={errors.guardian_relationship}>
                <ChoiceList tone={tone} columns={4} value={form.guardian_relationship} onChange={(value) => set("guardian_relationship", value as string)} options={RELATIONSHIP_OPTIONS} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field tone={tone} label="Phone" htmlFor="guardian_phone" required error={errors.guardian_phone}>
                  <TextInput tone={tone} id="guardian_phone" inputMode="tel" autoComplete="tel" placeholder="024 000 0000" value={form.guardian_phone} onChange={(event) => set("guardian_phone", event.target.value)} />
                </Field>
                <Field tone={tone} label="WhatsApp, if different" htmlFor="guardian_whatsapp" error={errors.guardian_whatsapp}>
                  <TextInput tone={tone} id="guardian_whatsapp" inputMode="tel" placeholder="024 000 0000" value={form.guardian_whatsapp} onChange={(event) => set("guardian_whatsapp", event.target.value)} />
                </Field>
              </div>
              <Field tone={tone} label="Email" htmlFor="guardian_email" error={errors.guardian_email}>
                <TextInput tone={tone} id="guardian_email" type="email" autoComplete="email" value={form.guardian_email} onChange={(event) => set("guardian_email", event.target.value)} />
              </Field>
              <Field tone={tone} label="Where do you live?" required error={errors.area}>
                <ChoiceList tone={tone} value={form.area} onChange={(value) => set("area", value as string)} options={AREAS.map((area) => ({ value: area, label: area }))} />
              </Field>
              {form.area === "Other" || form.area === "Nearby community" ? (
                <Field tone={tone} label="Which area?" htmlFor="area_other" required error={errors.area_other}>
                  <TextInput tone={tone} id="area_other" value={form.area_other} onChange={(event) => set("area_other", event.target.value)} />
                </Field>
              ) : null}
              <Guide tone={tone}>A second adult we can call if we cannot reach you during a session.</Guide>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field tone={tone} label="Emergency contact name" htmlFor="emergency_name" required error={errors.emergency_name}>
                  <TextInput tone={tone} id="emergency_name" value={form.emergency_name} onChange={(event) => set("emergency_name", event.target.value)} />
                </Field>
                <Field tone={tone} label="Emergency contact phone" htmlFor="emergency_phone" required error={errors.emergency_phone}>
                  <TextInput tone={tone} id="emergency_phone" inputMode="tel" placeholder="024 000 0000" value={form.emergency_phone} onChange={(event) => set("emergency_phone", event.target.value)} />
                </Field>
              </div>
              <Field
                tone={tone}
                label="Who else may pick your child up?"
                htmlFor="pickup_names"
                hint="Names of other adults or older siblings. We only release children to you or the people listed here."
                error={errors.pickup_names}
              >
                <TextInput tone={tone} id="pickup_names" value={form.pickup_names} onChange={(event) => set("pickup_names", event.target.value)} />
              </Field>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <Field tone={tone} label="Sessions a week" required error={errors.sessions_per_week} hint="Same monthly fee either way. Three suits kids who already love the game.">
                <SegmentedChoice
                  tone={tone}
                  value={form.sessions_per_week}
                  onChange={(value) => set("sessions_per_week", value)}
                  options={[
                    { value: "2", label: "2 a week" },
                    { value: "3", label: "3 a week" },
                  ]}
                />
              </Field>
              <Field tone={tone} label="Which times work for your family?" required error={errors.preferred_slots} hint="Pick every time that could work. We set the final timetable from the answers.">
                <ChoiceList
                  tone={tone}
                  multiple
                  columns={3}
                  value={form.preferred_slots}
                  onChange={(value) => set("preferred_slots", value as string[])}
                  options={KIDS_SLOTS.map((slot) => ({ value: slot, label: KIDS_SLOT_LABELS[slot] }))}
                />
              </Field>
              <Field tone={tone} label="How did you hear about us?" htmlFor="heard_from">
                <SelectInput tone={tone} id="heard_from" value={form.heard_from} onChange={(event) => set("heard_from", event.target.value)}>
                  <option value="">Choose one</option>
                  {HEARD_FROM.map((item) => (
                    <option key={item} value={item}>{HEARD_LABELS[item]}</option>
                  ))}
                </SelectInput>
              </Field>
              <Field tone={tone} label="Anything else?" htmlFor="notes" hint="Questions, goals for your child, or anything that would help." error={errors.notes}>
                <TextArea tone={tone} id="notes" rows={3} value={form.notes} onChange={(event) => set("notes", event.target.value)} />
              </Field>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <div className="rounded-2xl border border-[#ff6b35]/30 bg-[#ff6b35]/10 p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm font-semibold text-white">
                    {children.length} child{children.length > 1 ? "ren" : ""} · {form.sessions_per_week} sessions a week
                  </p>
                  <p className="text-2xl font-black text-white">
                    GHS {total}
                    <span className="text-sm font-semibold text-white/55"> / month</span>
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Nothing to pay today. The first session is free. After it, we share payment details for the month.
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
                  { key: "guardian", required: true, sentence: "I am this child's parent or guardian and I agree to them taking part in training." },
                  { key: "rules", required: true, sentence: "I agree to the court rules, and to drop off and pick up on time." },
                  { key: "privacy", required: true, sentence: "I understand these details are used to run training and keep my child safe." },
                  { key: "photo", required: false, sentence: "Photos or video of my child at training may be shared in Madina Basketball updates." },
                ]}
              />
            </>
          ) : null}

          {formError ? <FormBanner tone={tone} message={formError} /> : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {step > 0 ? (
              <button type="button" className={styles.secondary} onClick={() => setStep((current) => current - 1)}>
                Back
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className={styles.button} disabled={pending}>
              {step < STEPS.length - 1 ? "Continue" : pending ? "Sending…" : "Enrol now"}
            </button>
          </div>
        </form>
      </FormShell>
    </div>
  );
}
