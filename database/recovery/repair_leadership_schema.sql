-- Additive repair for the Payload CMS leadership collection.
-- Preserves existing columns and records. No DROP, DELETE, or TRUNCATE.
BEGIN;

ALTER TYPE public.enum_leadership_level ADD VALUE IF NOT EXISTS 'primary';

ALTER TABLE public.leadership
  ADD COLUMN IF NOT EXISTS position_code varchar,
  ADD COLUMN IF NOT EXISTS position_type public.enum_leadership_position_type,
  ADD COLUMN IF NOT EXISTS person_id integer,
  ADD COLUMN IF NOT EXISTS organization_id integer,
  ADD COLUMN IF NOT EXISTS governing_body_id integer,
  ADD COLUMN IF NOT EXISTS appointment_method public.enum_leadership_appointment_method,
  ADD COLUMN IF NOT EXISTS appointment_date timestamptz,
  ADD COLUMN IF NOT EXISTS effective_date timestamptz,
  ADD COLUMN IF NOT EXISTS acting_status boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS appointment_document_id integer,
  ADD COLUMN IF NOT EXISTS predecessor_id integer,
  ADD COLUMN IF NOT EXISTS successor_id integer,
  ADD COLUMN IF NOT EXISTS appointment_status public.enum_leadership_appointment_status DEFAULT 'planned',
  ADD COLUMN IF NOT EXISTS termination_date timestamptz,
  ADD COLUMN IF NOT EXISTS termination_document_id integer,
  ADD COLUMN IF NOT EXISTS termination_reason varchar;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_person_id_members_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_person_id_members_id_fk
      FOREIGN KEY (person_id) REFERENCES public.members(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_organization_id_party_organizations_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_organization_id_party_organizations_id_fk
      FOREIGN KEY (organization_id) REFERENCES public.party_organizations(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_governing_body_id_governing_bodies_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_governing_body_id_governing_bodies_id_fk
      FOREIGN KEY (governing_body_id) REFERENCES public.governing_bodies(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_appointment_document_id_media_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_appointment_document_id_media_id_fk
      FOREIGN KEY (appointment_document_id) REFERENCES public.media(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_predecessor_id_leadership_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_predecessor_id_leadership_id_fk
      FOREIGN KEY (predecessor_id) REFERENCES public.leadership(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_successor_id_leadership_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_successor_id_leadership_id_fk
      FOREIGN KEY (successor_id) REFERENCES public.leadership(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'leadership_termination_document_id_media_id_fk') THEN
    ALTER TABLE public.leadership ADD CONSTRAINT leadership_termination_document_id_media_id_fk
      FOREIGN KEY (termination_document_id) REFERENCES public.media(id) ON DELETE SET NULL;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS leadership_person_idx ON public.leadership(person_id);
CREATE INDEX IF NOT EXISTS leadership_organization_idx ON public.leadership(organization_id);
CREATE INDEX IF NOT EXISTS leadership_governing_body_idx ON public.leadership(governing_body_id);
CREATE INDEX IF NOT EXISTS leadership_appointment_document_idx ON public.leadership(appointment_document_id);
CREATE INDEX IF NOT EXISTS leadership_predecessor_idx ON public.leadership(predecessor_id);
CREATE INDEX IF NOT EXISTS leadership_successor_idx ON public.leadership(successor_id);
CREATE INDEX IF NOT EXISTS leadership_appointment_status_idx ON public.leadership(appointment_status);
CREATE INDEX IF NOT EXISTS leadership_termination_document_idx ON public.leadership(termination_document_id);

COMMIT;
