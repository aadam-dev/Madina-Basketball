-- Madina Minis: kids training enrolments (one row per child).
-- Run in the Madina Supabase SQL editor. Safe to re-run.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS kids_enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_ref UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'trial_booked', 'enrolled', 'waitlist', 'withdrawn')),

  -- Child
  child_name TEXT NOT NULL,
  child_dob DATE NOT NULL,
  child_gender TEXT,
  school TEXT,
  experience TEXT NOT NULL,
  medical_notes TEXT,

  -- Guardian
  guardian_name TEXT NOT NULL,
  guardian_relationship TEXT NOT NULL,
  guardian_phone TEXT NOT NULL,
  guardian_whatsapp TEXT,
  guardian_email TEXT,
  area TEXT NOT NULL,
  area_other TEXT,

  -- Safety and pickup
  emergency_name TEXT NOT NULL,
  emergency_phone TEXT NOT NULL,
  pickup_names TEXT,

  -- Plan
  sessions_per_week INTEGER NOT NULL CHECK (sessions_per_week IN (2, 3)),
  preferred_slots TEXT[] NOT NULL DEFAULT '{}',
  monthly_fee_ghs INTEGER NOT NULL DEFAULT 200,
  heard_from TEXT,
  notes TEXT,

  photo_consent BOOLEAN NOT NULL DEFAULT FALSE,
  consents JSONB NOT NULL DEFAULT '[]'::jsonb,
  admin_notes TEXT,
  reviewed_at TIMESTAMPTZ,
  reviewed_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kids_enrollments_status ON kids_enrollments(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_kids_enrollments_family ON kids_enrollments(family_ref);

-- Only the service role (server) reads and writes. No public policies.
ALTER TABLE kids_enrollments ENABLE ROW LEVEL SECURITY;
