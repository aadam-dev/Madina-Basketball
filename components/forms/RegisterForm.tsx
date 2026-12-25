"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ageFromDob } from "@/lib/forms/phone";
import {
  AREAS,
  AVAILABLE_DAYS,
  AVAILABLE_TIMES,
  GENDERS,
  HEARD_FROM,
  PLAYING_POSITIONS,
  POLICY_VERSION,
  RELATIONSHIPS,
  SKILL_LEVELS,
  type ConsentKey,
} from "@/lib/forms/policies";
import { fieldErrors, registerSchema } from "@/lib/forms/schemas";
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

const emptyConsents: Partial<Record<ConsentKey, boolean>> = {
  rules: false,
  privacy: false,
  impact: false,
  photo: false,
};

export default function RegisterForm() {
  const { t } = useI18n();
  const tf = t.forms.register;
  const tc = t.forms.common;
  const STEPS = tf.steps;
  const tone = "light" as const;
  const styles = toneClasses(tone);
  const startedAt = useRef(Date.now());
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [website, setWebsite] = useState("");
  const [hasTeam, setHasTeam] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    nickname: "",
    date_of_birth: "",
    under_18: false,
    gender: "",
    phone: "",
    email: "",
    area: "",
    area_other: "",
    skill_level: "",
    interests: [] as string[],
    playing_position: "",
    jersey_number: "",
    team_name: "",
    available_days: [] as string[],
    available_times: [] as string[],
    heard_from: "",
    player_notes: "",
    emergency_name: "",
    emergency_relationship: "",
    emergency_phone: "",
    guardian_name: "",
    guardian_relationship: "",
    guardian_phone: "",
    guardian_consent: false,
    medical_notes: "",
    consents: emptyConsents,
  });

  const age = form.date_of_birth ? ageFromDob(form.date_of_birth) : null;
  const minor = (age !== null && age < 18) || (!form.date_of_birth && form.under_18);
  const needsAreaDetail = form.area === "Other" || form.area === "Nearby community";

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const stepFields = [
    ["full_name", "nickname", "date_of_birth", "under_18", "phone", "email", "area", "area_other", "gender"],
    [
      "skill_level",
      "interests",
      "playing_position",
      "jersey_number",
      "team_name",
      "available_days",
      "available_times",
      "heard_from",
      "player_notes",
    ],
    [
      "emergency_name",
      "emergency_relationship",
      "emergency_phone",
      "guardian_name",
      "guardian_relationship",
      "guardian_phone",
      "guardian_consent",
      "medical_notes",
    ],
  ];

  function payload() {
    return {
      ...form,
      team_name: hasTeam ? form.team_name : "",
      consents: (["rules", "privacy", "impact", "photo"] as ConsentKey[]).map((key) => ({
        key,
        required: key !== "photo",
        accepted: form.consents[key] === true,
        policy_version: POLICY_VERSION,
      })),
      website,
      started_at: startedAt.current,
    };
  }

  function continueStep() {
    const parsed = registerSchema.safeParse(payload());
    if (!parsed.success) {
      const next = localizeErrors(t.forms.errors, fieldErrors(parsed.error));
      const current = stepFields[step].filter((key) => next[key]);
      if (current.length) {
        setErrors(Object.fromEntries(current.map((key) => [key, next[key]])));
        return;
      }
    }
    setErrors({});
    setStep(step + 1);
  }

  async function submit() {
    setFormError("");
    const body = payload();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const next = localizeErrors(t.forms.errors, fieldErrors(parsed.error));
      setErrors(next);
      const first = Object.keys(next)[0];
      if (
        ["full_name", "nickname", "date_of_birth", "under_18", "phone", "email", "area", "area_other", "gender"].includes(
          first || ""
        )
      ) {
        setStep(0);
      } else if (
        [
          "skill_level",
          "interests",
          "playing_position",
          "jersey_number",
          "team_name",
          "available_days",
          "available_times",
          "heard_from",
          "player_notes",
        ].includes(first || "")
      ) {
        setStep(1);
      } else if (first?.startsWith("emergency") || first?.startsWith("guardian") || first === "medical_notes") {
        setStep(2);
      } else setStep(3);
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/forms/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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
    <FormShell
      tone={tone}
      title={tf.title}
      subtitle={tf.subtitle}
      steps={STEPS}
      activeStep={step}
    >
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (step < 3) continueStep();
          else void submit();
        }}
      >
        <input
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          name="website"
        />

        {step === 0 && (
          <div className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field tone={tone} label={tc.fullName} htmlFor="full_name" required error={errors.full_name}>
                <TextInput
                  tone={tone}
                  id="full_name"
                  autoComplete="name"
                  placeholder={tf.fullNamePlaceholder}
                  value={form.full_name}
                  onChange={(event) => set("full_name", event.target.value)}
                />
              </Field>
              <Field tone={tone} label={tf.nickname} htmlFor="nickname" error={errors.nickname} hint={tf.nicknameHint}>
                <TextInput
                  tone={tone}
                  id="nickname"
                  placeholder={tf.optionalPlaceholder}
                  value={form.nickname}
                  onChange={(event) => set("nickname", event.target.value)}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                tone={tone}
                label={tf.dob}
                htmlFor="date_of_birth"
                error={errors.date_of_birth}
                hint={age !== null ? `${tf.agePrefix} ${age}` : tf.dobHint}
              >
                <TextInput
                  tone={tone}
                  id="date_of_birth"
                  type="date"
                  value={form.date_of_birth}
                  onChange={(event) => {
                    set("date_of_birth", event.target.value);
                    if (event.target.value) set("under_18", false);
                  }}
                />
              </Field>
              <Field tone={tone} label={tf.gender} error={errors.gender}>
                <SegmentedChoice
                  tone={tone}
                  value={form.gender}
                  onChange={(value) => set("gender", value)}
                  options={GENDERS.map((gender) => ({
                    value: gender,
                    label: gender === "prefer_not_to_say" ? tf.skip : (t.forms.labels.genders[gender] ?? gender),
                  }))}
                />
              </Field>
            </div>

            {!form.date_of_birth ? (
              <Field tone={tone} label={tf.under18Q} error={errors.under_18}>
                <SegmentedChoice
                  tone={tone}
                  value={form.under_18 ? "yes" : "no"}
                  onChange={(value) => set("under_18", value === "yes")}
                  options={[
                    { value: "no", label: tf.no },
                    { value: "yes", label: tf.yes },
                  ]}
                />
              </Field>
            ) : null}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field tone={tone} label={tc.phone} htmlFor="phone" required error={errors.phone} hint={tf.phoneHint}>
                <TextInput
                  tone={tone}
                  id="phone"
                  inputMode="tel"
                  autoComplete="tel"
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
                  autoComplete="email"
                  placeholder={tf.emailPlaceholder}
                  value={form.email}
                  onChange={(event) => set("email", event.target.value)}
                />
              </Field>
            </div>

            <Field tone={tone} label={tf.area} htmlFor="area" required error={errors.area}>
              <SelectInput tone={tone} id="area" value={form.area} onChange={(event) => set("area", event.target.value)}>
                <option value="">{tf.areaPlaceholder}</option>
                {AREAS.map((area) => (
                  <option key={area} value={area}>
                    {t.forms.labels.areas[area] ?? area}
                  </option>
                ))}
              </SelectInput>
            </Field>
            {needsAreaDetail ? (
              <Field
                tone={tone}
                label={form.area === "Nearby community" ? tf.whichNearby : tf.whichArea}
                htmlFor="area_other"
                required
                error={errors.area_other}
              >
                <TextInput
                  tone={tone}
                  id="area_other"
                  placeholder={tf.areaOtherPlaceholder}
                  value={form.area_other}
                  onChange={(event) => set("area_other", event.target.value)}
                />
              </Field>
            ) : null}
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-6">
            <Field tone={tone} label={tf.skillLevel} required error={errors.skill_level}>
              <ChoiceList
                tone={tone}
                value={form.skill_level}
                onChange={(value) => set("skill_level", value as string)}
                options={SKILL_LEVELS.map((level) => ({
                  value: level,
                  label: t.forms.labels.skillLevels[level] ?? level,
                  hint: t.forms.labels.skillHints[level],
                }))}
              />
            </Field>

            <Field tone={tone} label={tf.playHow} required error={errors.interests}>
              <ChoiceList
                tone={tone}
                multiple
                value={form.interests}
                onChange={(value) => set("interests", value as string[])}
                options={[
                  { value: "pickup", label: tf.interestPickup, hint: tf.interestPickupHint },
                  { value: "training", label: tf.interestTraining, hint: tf.interestTrainingHint },
                  { value: "competitive", label: tf.interestCompetitive, hint: tf.interestCompetitiveHint },
                  { value: "girls_women", label: tf.interestGirls, hint: tf.interestGirlsHint },
                ]}
              />
            </Field>

            <Field tone={tone} label={tf.primaryPosition} error={errors.playing_position}>
              <ChoiceList
                tone={tone}
                columns={4}
                value={form.playing_position}
                onChange={(value) => set("playing_position", value as string)}
                options={PLAYING_POSITIONS.map((position) => ({
                  value: position,
                  label: t.forms.labels.positions[position] ?? position,
                }))}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field tone={tone} label={tf.jersey} htmlFor="jersey_number" error={errors.jersey_number}>
                <TextInput
                  tone={tone}
                  id="jersey_number"
                  inputMode="numeric"
                  placeholder={tf.jerseyPlaceholder}
                  value={form.jersey_number}
                  onChange={(event) => set("jersey_number", event.target.value)}
                />
              </Field>
              <Field tone={tone} label={tf.teamAffiliation} error={errors.team_name}>
                <SegmentedChoice
                  tone={tone}
                  value={hasTeam ? "yes" : "no"}
                  onChange={(value) => {
                    const next = value === "yes";
                    setHasTeam(next);
                    if (!next) set("team_name", "");
                  }}
                  options={[
                    { value: "no", label: tf.noTeam },
                    { value: "yes", label: tf.yes },
                  ]}
                />
              </Field>
            </div>

            {hasTeam ? (
              <Field tone={tone} label={tf.teamNames} htmlFor="team_name" error={errors.team_name}>
                <TextInput
                  tone={tone}
                  id="team_name"
                  placeholder={tf.teamPlaceholder}
                  value={form.team_name}
                  onChange={(event) => set("team_name", event.target.value)}
                />
              </Field>
            ) : null}

            <Field tone={tone} label={tf.availableDays} error={errors.available_days}>
              <ChoiceList
                tone={tone}
                multiple
                columns={4}
                value={form.available_days}
                onChange={(value) => set("available_days", value as string[])}
                options={AVAILABLE_DAYS.map((day) => ({ value: day, label: t.forms.labels.days[day] ?? day }))}
              />
            </Field>

            <Field tone={tone} label={tf.availableTimes} error={errors.available_times}>
              <ChoiceList
                tone={tone}
                multiple
                columns={3}
                value={form.available_times}
                onChange={(value) => set("available_times", value as string[])}
                options={AVAILABLE_TIMES.map((slot) => ({ value: slot, label: t.forms.labels.times[slot] ?? slot }))}
              />
            </Field>

            <Field tone={tone} label={tf.heardQ} htmlFor="heard_from" error={errors.heard_from}>
              <SelectInput
                tone={tone}
                id="heard_from"
                value={form.heard_from}
                onChange={(event) => set("heard_from", event.target.value)}
              >
                <option value="">{tc.chooseOne}</option>
                {HEARD_FROM.map((item) => (
                  <option key={item} value={item}>
                    {t.forms.labels.heardFrom[item] ?? item}
                  </option>
                ))}
              </SelectInput>
            </Field>

            <Field
              tone={tone}
              label={tf.notesQ}
              htmlFor="player_notes"
              error={errors.player_notes}
              hint={tf.notesHint}
            >
              <TextArea
                tone={tone}
                id="player_notes"
                value={form.player_notes}
                onChange={(event) => set("player_notes", event.target.value)}
              />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <Guide tone={tone}>
              {tf.safetyGuide}
            </Guide>
            <Field tone={tone} label={tf.emergencyName} htmlFor="emergency_name" required error={errors.emergency_name}>
              <TextInput
                tone={tone}
                id="emergency_name"
                value={form.emergency_name}
                onChange={(event) => set("emergency_name", event.target.value)}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                tone={tone}
                label={tf.relationship}
                htmlFor="emergency_relationship"
                required
                error={errors.emergency_relationship}
              >
                <SelectInput
                  tone={tone}
                  id="emergency_relationship"
                  value={form.emergency_relationship}
                  onChange={(event) => set("emergency_relationship", event.target.value)}
                >
                  <option value="">{tc.choose}</option>
                  {RELATIONSHIPS.map((item) => (
                    <option key={item} value={item}>
                      {t.forms.labels.relationships[item] ?? item}
                    </option>
                  ))}
                </SelectInput>
              </Field>
              <Field tone={tone} label={tf.emergencyPhone} htmlFor="emergency_phone" required error={errors.emergency_phone}>
                <TextInput
                  tone={tone}
                  id="emergency_phone"
                  inputMode="tel"
                  placeholder="024 000 0000"
                  value={form.emergency_phone}
                  onChange={(event) => set("emergency_phone", event.target.value)}
                />
              </Field>
            </div>
            <Field
              tone={tone}
              label={tf.medicalNote}
              htmlFor="medical_notes"
              error={errors.medical_notes}
              hint={tf.medicalHint}
            >
              <TextArea
                tone={tone}
                id="medical_notes"
                value={form.medical_notes}
                onChange={(event) => set("medical_notes", event.target.value)}
              />
            </Field>

            {minor ? (
              <div className="grid gap-5 rounded-2xl border border-[#ff6b35]/25 bg-[#fff7f3] p-4 sm:p-5">
                <Guide tone={tone}>{tf.minorGuide}</Guide>
                <Field tone={tone} label={tf.guardianName} htmlFor="guardian_name" required error={errors.guardian_name}>
                  <TextInput
                    tone={tone}
                    id="guardian_name"
                    value={form.guardian_name}
                    onChange={(event) => set("guardian_name", event.target.value)}
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    tone={tone}
                    label={tf.relationship}
                    htmlFor="guardian_relationship"
                    required
                    error={errors.guardian_relationship}
                  >
                    <SelectInput
                      tone={tone}
                      id="guardian_relationship"
                      value={form.guardian_relationship}
                      onChange={(event) => set("guardian_relationship", event.target.value)}
                    >
                      <option value="">{tc.choose}</option>
                      {RELATIONSHIPS.map((item) => (
                        <option key={item} value={item}>
                          {t.forms.labels.relationships[item] ?? item}
                        </option>
                      ))}
                    </SelectInput>
                  </Field>
                  <Field tone={tone} label={tf.guardianPhone} htmlFor="guardian_phone" required error={errors.guardian_phone}>
                    <TextInput
                      tone={tone}
                      id="guardian_phone"
                      inputMode="tel"
                      value={form.guardian_phone}
                      onChange={(event) => set("guardian_phone", event.target.value)}
                    />
                  </Field>
                </div>
                <ChoiceList
                  tone={tone}
                  value={form.guardian_consent ? "yes" : ""}
                  onChange={(value) => set("guardian_consent", value === "yes")}
                  options={[
                    {
                      value: "yes",
                      label: tf.guardianConsentOption,
                    },
                  ]}
                />
                {errors.guardian_consent ? <p className={styles.error}>{errors.guardian_consent}</p> : null}
              </div>
            ) : null}
          </div>
        )}

        {step === 3 && (
          <ConsentGroup
            tone={tone}
            errors={errors}
            value={form.consents}
            onChange={(key, accepted) => set("consents", { ...form.consents, [key]: accepted })}
            preface={minor ? tf.preface : undefined}
            items={[
              { key: "rules", required: true, sentence: tf.consentRules },
              { key: "privacy", required: true, sentence: tf.consentPrivacy },
              {
                key: "impact",
                required: true,
                sentence: tf.consentImpact,
              },
              { key: "photo", required: false, sentence: tf.consentPhoto },
            ]}
          />
        )}

        {formError ? <FormBanner tone={tone} message={formError} /> : null}

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
          {step > 0 ? (
            <button type="button" className={styles.secondary} onClick={() => setStep(step - 1)}>
              <ArrowLeft className="h-4 w-4" />
              {tc.back}
            </button>
          ) : null}
          <button type="submit" className={`${styles.button} ml-auto min-w-[10rem]`} disabled={pending}>
            {step < 3 ? (
              <>
                {tc.continue}
                <ArrowRight className="h-4 w-4" />
              </>
            ) : pending ? (
              tc.sending
            ) : (
              tf.submit
            )}
          </button>
        </div>
      </form>
    </FormShell>
  );
}
