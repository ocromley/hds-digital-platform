-- HDS Digital Platform: additive recovery of governance schema
-- Based on migration 20261103_145346.ts and the observed database state.
-- Review before execution. No DROP/TRUNCATE statements are present.
BEGIN;

-- Missing ENUM types only. Existing types are preserved.
DO $$ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_leadership_position_type') THEN CREATE TYPE public.enum_leadership_position_type AS ENUM ('elected','appointed','ex_officio','acting','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_leadership_appointment_method') THEN CREATE TYPE public.enum_leadership_appointment_method AS ENUM ('election','appointment','ex_officio','delegation','acting_assignment','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_leadership_appointment_status') THEN CREATE TYPE public.enum_leadership_appointment_status AS ENUM ('planned','active','completed','terminated_early','suspended','cancelled'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_body_memberships_membership_category') THEN CREATE TYPE public.enum_body_memberships_membership_category AS ENUM ('elected','lifelong','ex_officio','appointed','delegated','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_body_memberships_membership_basis') THEN CREATE TYPE public.enum_body_memberships_membership_basis AS ENUM ('election','statutory_lifetime','office','appointment','delegation','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_body_memberships_representation_source') THEN CREATE TYPE public.enum_body_memberships_representation_source AS ENUM ('direct_election','regional_representation','local_representation','ex_officio','lifetime','delegation','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_body_memberships_membership_status') THEN CREATE TYPE public.enum_body_memberships_membership_status AS ENUM ('active','completed','suspended','terminated','cancelled'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_body_memberships_publication_status') THEN CREATE TYPE public.enum_body_memberships_publication_status AS ENUM ('draft','published'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_governance_decisions_decision_type') THEN CREATE TYPE public.enum_governance_decisions_decision_type AS ENUM ('resolution','decree','edict','directive','order','ordinance','decision','minutes','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_governance_decisions_decision_status') THEN CREATE TYPE public.enum_governance_decisions_decision_status AS ENUM ('draft','adopted','effective','expired','repealed','superseded'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_governance_decisions_publication_status') THEN CREATE TYPE public.enum_governance_decisions_publication_status AS ENUM ('draft','published'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meetings_meeting_type') THEN CREATE TYPE public.enum_meetings_meeting_type AS ENUM ('regular','extraordinary','constituent','reporting','electoral','joint','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meetings_meeting_format') THEN CREATE TYPE public.enum_meetings_meeting_format AS ENUM ('in_person','remote','hybrid'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meetings_meeting_status') THEN CREATE TYPE public.enum_meetings_meeting_status AS ENUM ('planned','convened','in_progress','completed','postponed','cancelled'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meetings_publication_status') THEN CREATE TYPE public.enum_meetings_publication_status AS ENUM ('draft','published'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meeting_participants_participation_basis') THEN CREATE TYPE public.enum_meeting_participants_participation_basis AS ENUM ('body_membership','delegation','ex_officio','invitation','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meeting_participants_participation_role') THEN CREATE TYPE public.enum_meeting_participants_participation_role AS ENUM ('regular','reserve_delegate','guest','rapporteur','secretary','observer'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meeting_participants_voting_right_basis') THEN CREATE TYPE public.enum_meeting_participants_voting_right_basis AS ENUM ('body_membership','statutory_authority','delegation','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meeting_participants_attendance_status') THEN CREATE TYPE public.enum_meeting_participants_attendance_status AS ENUM ('not_registered','present','absent','left_early','remote','withdrawn'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_meeting_participants_publication_status') THEN CREATE TYPE public.enum_meeting_participants_publication_status AS ENUM ('draft','published'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_votes_voting_method') THEN CREATE TYPE public.enum_votes_voting_method AS ENUM ('open','roll_call','secret','electronic'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_votes_threshold_type') THEN CREATE TYPE public.enum_votes_threshold_type AS ENUM ('simple_majority','absolute_majority','qualified_majority','unanimity','other'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_votes_voting_result') THEN CREATE TYPE public.enum_votes_voting_result AS ENUM ('approved','rejected','deferred','cancelled','undetermined'); END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typnamespace='public'::regnamespace AND typname='enum_votes_publication_status') THEN CREATE TYPE public.enum_votes_publication_status AS ENUM ('draft','published'); END IF;
END $$;

-- Missing governance tables.
CREATE TABLE IF NOT EXISTS public.body_memberships (
 id serial PRIMARY KEY, person_id integer NOT NULL, body_id integer NOT NULL,
 membership_category public.enum_body_memberships_membership_category NOT NULL,
 membership_basis public.enum_body_memberships_membership_basis NOT NULL,
 representation_source public.enum_body_memberships_representation_source,
 represented_organization_id integer, qualifying_position_id integer,
 election_date timestamptz(3), valid_from timestamptz(3) NOT NULL, valid_until timestamptz(3),
 decision_reference varchar, supporting_document_id integer,
 membership_status public.enum_body_memberships_membership_status DEFAULT 'active' NOT NULL,
 termination_date timestamptz(3), termination_reason varchar, sort_order numeric DEFAULT 0,
 publication_status public.enum_body_memberships_publication_status DEFAULT 'draft' NOT NULL,
 updated_at timestamptz(3) DEFAULT now() NOT NULL, created_at timestamptz(3) DEFAULT now() NOT NULL
);
CREATE TABLE IF NOT EXISTS public.governance_decisions (
 id serial PRIMARY KEY, decision_number varchar NOT NULL, title varchar NOT NULL,
 decision_type public.enum_governance_decisions_decision_type NOT NULL,
 issuing_body_id integer, issuing_person_id integer, issuing_position_id integer,
 decision_date timestamptz(3) NOT NULL, effective_date timestamptz(3), subject varchar, summary varchar,
 related_person_id integer, related_body_id integer, document_id integer, additional_notes varchar,
 decision_status public.enum_governance_decisions_decision_status DEFAULT 'adopted' NOT NULL,
 publication_status public.enum_governance_decisions_publication_status DEFAULT 'draft' NOT NULL,
 updated_at timestamptz(3) DEFAULT now() NOT NULL, created_at timestamptz(3) DEFAULT now() NOT NULL
);
CREATE TABLE IF NOT EXISTS public.meetings (
 id serial PRIMARY KEY, title varchar NOT NULL, meeting_number varchar,
 governing_body_id integer NOT NULL, meeting_type public.enum_meetings_meeting_type NOT NULL,
 meeting_date timestamptz(3) NOT NULL, end_date timestamptz(3),
 meeting_format public.enum_meetings_meeting_format NOT NULL, location varchar, remote_platform varchar,
 convener_id integer, chairperson_id integer, convocation_date timestamptz(3), notification_date timestamptz(3),
 quorum_required_participants numeric, quorum_registered_participants numeric,
 quorum_quorum_confirmed boolean DEFAULT false, quorum_quorum_notes varchar, minutes_id integer,
 meeting_status public.enum_meetings_meeting_status DEFAULT 'planned' NOT NULL,
 meeting_summary varchar, additional_notes varchar,
 publication_status public.enum_meetings_publication_status DEFAULT 'draft' NOT NULL,
 sort_order numeric DEFAULT 0, updated_at timestamptz(3) DEFAULT now() NOT NULL,
 created_at timestamptz(3) DEFAULT now() NOT NULL
);
CREATE TABLE IF NOT EXISTS public.meetings_agenda (
 _order integer NOT NULL, _parent_id integer NOT NULL, id varchar PRIMARY KEY NOT NULL,
 item_number numeric NOT NULL, item_title varchar NOT NULL, item_description varchar, rapporteur_id integer
);
CREATE TABLE IF NOT EXISTS public.meetings_supporting_documents (
 _order integer NOT NULL, _parent_id integer NOT NULL, id varchar PRIMARY KEY NOT NULL,
 document_id integer NOT NULL, description varchar
);
CREATE TABLE IF NOT EXISTS public.meetings_rels (
 id serial PRIMARY KEY, "order" integer, parent_id integer NOT NULL, path varchar NOT NULL,
 governance_decisions_id integer
);
CREATE TABLE IF NOT EXISTS public.meeting_participants (
 id serial PRIMARY KEY, meeting_id integer NOT NULL, person_id integer NOT NULL,
 participation_basis public.enum_meeting_participants_participation_basis NOT NULL,
 body_membership_id integer, represented_organization_id integer, qualifying_position_id integer,
 participation_role public.enum_meeting_participants_participation_role DEFAULT 'regular' NOT NULL,
 voting_right boolean DEFAULT false,
 voting_right_basis public.enum_meeting_participants_voting_right_basis,
 attendance_status public.enum_meeting_participants_attendance_status DEFAULT 'not_registered' NOT NULL,
 registration_time timestamptz(3), departure_time timestamptz(3), participation_notes varchar,
 supporting_document_id integer,
 publication_status public.enum_meeting_participants_publication_status DEFAULT 'draft' NOT NULL,
 sort_order numeric DEFAULT 0, updated_at timestamptz(3) DEFAULT now() NOT NULL,
 created_at timestamptz(3) DEFAULT now() NOT NULL
);
CREATE TABLE IF NOT EXISTS public.votes (
 id serial PRIMARY KEY, title varchar NOT NULL, vote_number varchar, meeting_id integer NOT NULL,
 decision_id integer, agenda_item varchar, voting_method public.enum_votes_voting_method NOT NULL,
 vote_date timestamptz(3), eligible_voters numeric NOT NULL, registered_voters numeric NOT NULL,
 votes_cast numeric NOT NULL, votes_for numeric NOT NULL, votes_against numeric NOT NULL,
 votes_abstained numeric NOT NULL, invalid_ballots numeric DEFAULT 0,
 threshold_type public.enum_votes_threshold_type, required_percentage numeric,
 voting_result public.enum_votes_voting_result NOT NULL, result_notes varchar,
 secret_ballot_ballot_count numeric, secret_ballot_returned_ballots numeric,
 secret_ballot_counting_commission varchar, secret_ballot_counting_protocol_id integer,
 supporting_document_id integer, additional_notes varchar,
 publication_status public.enum_votes_publication_status DEFAULT 'draft' NOT NULL,
 sort_order numeric DEFAULT 0, updated_at timestamptz(3) DEFAULT now() NOT NULL,
 created_at timestamptz(3) DEFAULT now() NOT NULL
);

-- Six missing Payload relationship columns.
ALTER TABLE public.payload_locked_documents_rels
 ADD COLUMN IF NOT EXISTS body_memberships_id integer,
 ADD COLUMN IF NOT EXISTS governance_decisions_id integer,
 ADD COLUMN IF NOT EXISTS meetings_id integer,
 ADD COLUMN IF NOT EXISTS meeting_participants_id integer,
 ADD COLUMN IF NOT EXISTS votes_id integer,
 ADD COLUMN IF NOT EXISTS audit_log_id integer;

-- Foreign keys. Mandatory NOT NULL references use NO ACTION rather than the
-- contradictory SET NULL in the generated migration. Nullable references use SET NULL.
DO $$ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='body_memberships_person_id_members_id_fk' AND conrelid='public.body_memberships'::regclass) THEN ALTER TABLE public.body_memberships ADD CONSTRAINT body_memberships_person_id_members_id_fk FOREIGN KEY(person_id) REFERENCES public.members(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='body_memberships_body_id_governing_bodies_id_fk' AND conrelid='public.body_memberships'::regclass) THEN ALTER TABLE public.body_memberships ADD CONSTRAINT body_memberships_body_id_governing_bodies_id_fk FOREIGN KEY(body_id) REFERENCES public.governing_bodies(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='body_memberships_represented_organization_id_party_organizations_id_fk' AND conrelid='public.body_memberships'::regclass) THEN ALTER TABLE public.body_memberships ADD CONSTRAINT body_memberships_represented_organization_id_party_organizations_id_fk FOREIGN KEY(represented_organization_id) REFERENCES public.party_organizations(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='body_memberships_qualifying_position_id_leadership_id_fk' AND conrelid='public.body_memberships'::regclass) THEN ALTER TABLE public.body_memberships ADD CONSTRAINT body_memberships_qualifying_position_id_leadership_id_fk FOREIGN KEY(qualifying_position_id) REFERENCES public.leadership(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='body_memberships_supporting_document_id_media_id_fk' AND conrelid='public.body_memberships'::regclass) THEN ALTER TABLE public.body_memberships ADD CONSTRAINT body_memberships_supporting_document_id_media_id_fk FOREIGN KEY(supporting_document_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_issuing_body_id_governing_bodies_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_issuing_body_id_governing_bodies_id_fk FOREIGN KEY(issuing_body_id) REFERENCES public.governing_bodies(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_issuing_person_id_members_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_issuing_person_id_members_id_fk FOREIGN KEY(issuing_person_id) REFERENCES public.members(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_issuing_position_id_leadership_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_issuing_position_id_leadership_id_fk FOREIGN KEY(issuing_position_id) REFERENCES public.leadership(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_related_person_id_members_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_related_person_id_members_id_fk FOREIGN KEY(related_person_id) REFERENCES public.members(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_related_body_id_governing_bodies_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_related_body_id_governing_bodies_id_fk FOREIGN KEY(related_body_id) REFERENCES public.governing_bodies(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='governance_decisions_document_id_media_id_fk' AND conrelid='public.governance_decisions'::regclass) THEN ALTER TABLE public.governance_decisions ADD CONSTRAINT governance_decisions_document_id_media_id_fk FOREIGN KEY(document_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_agenda_rapporteur_id_members_id_fk' AND conrelid='public.meetings_agenda'::regclass) THEN ALTER TABLE public.meetings_agenda ADD CONSTRAINT meetings_agenda_rapporteur_id_members_id_fk FOREIGN KEY(rapporteur_id) REFERENCES public.members(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_agenda_parent_id_fk' AND conrelid='public.meetings_agenda'::regclass) THEN ALTER TABLE public.meetings_agenda ADD CONSTRAINT meetings_agenda_parent_id_fk FOREIGN KEY(_parent_id) REFERENCES public.meetings(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_supporting_documents_document_id_media_id_fk' AND conrelid='public.meetings_supporting_documents'::regclass) THEN ALTER TABLE public.meetings_supporting_documents ADD CONSTRAINT meetings_supporting_documents_document_id_media_id_fk FOREIGN KEY(document_id) REFERENCES public.media(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_supporting_documents_parent_id_fk' AND conrelid='public.meetings_supporting_documents'::regclass) THEN ALTER TABLE public.meetings_supporting_documents ADD CONSTRAINT meetings_supporting_documents_parent_id_fk FOREIGN KEY(_parent_id) REFERENCES public.meetings(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_governing_body_id_governing_bodies_id_fk' AND conrelid='public.meetings'::regclass) THEN ALTER TABLE public.meetings ADD CONSTRAINT meetings_governing_body_id_governing_bodies_id_fk FOREIGN KEY(governing_body_id) REFERENCES public.governing_bodies(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_convener_id_members_id_fk' AND conrelid='public.meetings'::regclass) THEN ALTER TABLE public.meetings ADD CONSTRAINT meetings_convener_id_members_id_fk FOREIGN KEY(convener_id) REFERENCES public.members(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_chairperson_id_members_id_fk' AND conrelid='public.meetings'::regclass) THEN ALTER TABLE public.meetings ADD CONSTRAINT meetings_chairperson_id_members_id_fk FOREIGN KEY(chairperson_id) REFERENCES public.members(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_minutes_id_media_id_fk' AND conrelid='public.meetings'::regclass) THEN ALTER TABLE public.meetings ADD CONSTRAINT meetings_minutes_id_media_id_fk FOREIGN KEY(minutes_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_rels_parent_fk' AND conrelid='public.meetings_rels'::regclass) THEN ALTER TABLE public.meetings_rels ADD CONSTRAINT meetings_rels_parent_fk FOREIGN KEY(parent_id) REFERENCES public.meetings(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meetings_rels_governance_decisions_fk' AND conrelid='public.meetings_rels'::regclass) THEN ALTER TABLE public.meetings_rels ADD CONSTRAINT meetings_rels_governance_decisions_fk FOREIGN KEY(governance_decisions_id) REFERENCES public.governance_decisions(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_meeting_id_meetings_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_meeting_id_meetings_id_fk FOREIGN KEY(meeting_id) REFERENCES public.meetings(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_person_id_members_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_person_id_members_id_fk FOREIGN KEY(person_id) REFERENCES public.members(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_body_membership_id_body_memberships_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_body_membership_id_body_memberships_id_fk FOREIGN KEY(body_membership_id) REFERENCES public.body_memberships(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_represented_organization_id_party_organizations_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_represented_organization_id_party_organizations_id_fk FOREIGN KEY(represented_organization_id) REFERENCES public.party_organizations(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_qualifying_position_id_leadership_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_qualifying_position_id_leadership_id_fk FOREIGN KEY(qualifying_position_id) REFERENCES public.leadership(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='meeting_participants_supporting_document_id_media_id_fk' AND conrelid='public.meeting_participants'::regclass) THEN ALTER TABLE public.meeting_participants ADD CONSTRAINT meeting_participants_supporting_document_id_media_id_fk FOREIGN KEY(supporting_document_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='votes_meeting_id_meetings_id_fk' AND conrelid='public.votes'::regclass) THEN ALTER TABLE public.votes ADD CONSTRAINT votes_meeting_id_meetings_id_fk FOREIGN KEY(meeting_id) REFERENCES public.meetings(id) ON DELETE NO ACTION; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='votes_decision_id_governance_decisions_id_fk' AND conrelid='public.votes'::regclass) THEN ALTER TABLE public.votes ADD CONSTRAINT votes_decision_id_governance_decisions_id_fk FOREIGN KEY(decision_id) REFERENCES public.governance_decisions(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='votes_secret_ballot_counting_protocol_id_media_id_fk' AND conrelid='public.votes'::regclass) THEN ALTER TABLE public.votes ADD CONSTRAINT votes_secret_ballot_counting_protocol_id_media_id_fk FOREIGN KEY(secret_ballot_counting_protocol_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='votes_supporting_document_id_media_id_fk' AND conrelid='public.votes'::regclass) THEN ALTER TABLE public.votes ADD CONSTRAINT votes_supporting_document_id_media_id_fk FOREIGN KEY(supporting_document_id) REFERENCES public.media(id) ON DELETE SET NULL; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_body_memberships_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_body_memberships_fk FOREIGN KEY(body_memberships_id) REFERENCES public.body_memberships(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_governance_decisions_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_governance_decisions_fk FOREIGN KEY(governance_decisions_id) REFERENCES public.governance_decisions(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_meetings_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_meetings_fk FOREIGN KEY(meetings_id) REFERENCES public.meetings(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_meeting_participants_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_meeting_participants_fk FOREIGN KEY(meeting_participants_id) REFERENCES public.meeting_participants(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_votes_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_votes_fk FOREIGN KEY(votes_id) REFERENCES public.votes(id) ON DELETE CASCADE; END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='payload_locked_documents_rels_audit_log_fk' AND conrelid='public.payload_locked_documents_rels'::regclass) THEN ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_audit_log_fk FOREIGN KEY(audit_log_id) REFERENCES public.audit_log(id) ON DELETE CASCADE; END IF;
END $$;

-- Indexes for new tables and newly added relationship columns.
CREATE INDEX IF NOT EXISTS body_memberships_person_idx ON public.body_memberships(person_id);
CREATE INDEX IF NOT EXISTS body_memberships_body_idx ON public.body_memberships(body_id);
CREATE INDEX IF NOT EXISTS body_memberships_represented_organization_idx ON public.body_memberships(represented_organization_id);
CREATE INDEX IF NOT EXISTS body_memberships_qualifying_position_idx ON public.body_memberships(qualifying_position_id);
CREATE INDEX IF NOT EXISTS body_memberships_supporting_document_idx ON public.body_memberships(supporting_document_id);
CREATE INDEX IF NOT EXISTS body_memberships_updated_at_idx ON public.body_memberships(updated_at);
CREATE INDEX IF NOT EXISTS body_memberships_created_at_idx ON public.body_memberships(created_at);
CREATE INDEX IF NOT EXISTS governance_decisions_issuing_body_idx ON public.governance_decisions(issuing_body_id);
CREATE INDEX IF NOT EXISTS governance_decisions_issuing_person_idx ON public.governance_decisions(issuing_person_id);
CREATE INDEX IF NOT EXISTS governance_decisions_issuing_position_idx ON public.governance_decisions(issuing_position_id);
CREATE INDEX IF NOT EXISTS governance_decisions_related_person_idx ON public.governance_decisions(related_person_id);
CREATE INDEX IF NOT EXISTS governance_decisions_related_body_idx ON public.governance_decisions(related_body_id);
CREATE INDEX IF NOT EXISTS governance_decisions_document_idx ON public.governance_decisions(document_id);
CREATE INDEX IF NOT EXISTS governance_decisions_updated_at_idx ON public.governance_decisions(updated_at);
CREATE INDEX IF NOT EXISTS governance_decisions_created_at_idx ON public.governance_decisions(created_at);
CREATE INDEX IF NOT EXISTS meetings_agenda_order_idx ON public.meetings_agenda(_order);
CREATE INDEX IF NOT EXISTS meetings_agenda_parent_id_idx ON public.meetings_agenda(_parent_id);
CREATE INDEX IF NOT EXISTS meetings_agenda_rapporteur_idx ON public.meetings_agenda(rapporteur_id);
CREATE INDEX IF NOT EXISTS meetings_supporting_documents_order_idx ON public.meetings_supporting_documents(_order);
CREATE INDEX IF NOT EXISTS meetings_supporting_documents_parent_id_idx ON public.meetings_supporting_documents(_parent_id);
CREATE INDEX IF NOT EXISTS meetings_supporting_documents_document_idx ON public.meetings_supporting_documents(document_id);
CREATE INDEX IF NOT EXISTS meetings_governing_body_idx ON public.meetings(governing_body_id);
CREATE INDEX IF NOT EXISTS meetings_convener_idx ON public.meetings(convener_id);
CREATE INDEX IF NOT EXISTS meetings_chairperson_idx ON public.meetings(chairperson_id);
CREATE INDEX IF NOT EXISTS meetings_minutes_idx ON public.meetings(minutes_id);
CREATE INDEX IF NOT EXISTS meetings_updated_at_idx ON public.meetings(updated_at);
CREATE INDEX IF NOT EXISTS meetings_created_at_idx ON public.meetings(created_at);
CREATE INDEX IF NOT EXISTS meetings_rels_order_idx ON public.meetings_rels("order");
CREATE INDEX IF NOT EXISTS meetings_rels_parent_idx ON public.meetings_rels(parent_id);
CREATE INDEX IF NOT EXISTS meetings_rels_path_idx ON public.meetings_rels(path);
CREATE INDEX IF NOT EXISTS meetings_rels_governance_decisions_id_idx ON public.meetings_rels(governance_decisions_id);
CREATE INDEX IF NOT EXISTS meeting_participants_meeting_idx ON public.meeting_participants(meeting_id);
CREATE INDEX IF NOT EXISTS meeting_participants_person_idx ON public.meeting_participants(person_id);
CREATE INDEX IF NOT EXISTS meeting_participants_body_membership_idx ON public.meeting_participants(body_membership_id);
CREATE INDEX IF NOT EXISTS meeting_participants_represented_organization_idx ON public.meeting_participants(represented_organization_id);
CREATE INDEX IF NOT EXISTS meeting_participants_qualifying_position_idx ON public.meeting_participants(qualifying_position_id);
CREATE INDEX IF NOT EXISTS meeting_participants_supporting_document_idx ON public.meeting_participants(supporting_document_id);
CREATE INDEX IF NOT EXISTS meeting_participants_updated_at_idx ON public.meeting_participants(updated_at);
CREATE INDEX IF NOT EXISTS meeting_participants_created_at_idx ON public.meeting_participants(created_at);
CREATE INDEX IF NOT EXISTS votes_meeting_idx ON public.votes(meeting_id);
CREATE INDEX IF NOT EXISTS votes_decision_idx ON public.votes(decision_id);
CREATE INDEX IF NOT EXISTS votes_secret_ballot_secret_ballot_counting_protocol_idx ON public.votes(secret_ballot_counting_protocol_id);
CREATE INDEX IF NOT EXISTS votes_supporting_document_idx ON public.votes(supporting_document_id);
CREATE INDEX IF NOT EXISTS votes_updated_at_idx ON public.votes(updated_at);
CREATE INDEX IF NOT EXISTS votes_created_at_idx ON public.votes(created_at);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_body_memberships_id_idx ON public.payload_locked_documents_rels(body_memberships_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_governance_decisions_id_idx ON public.payload_locked_documents_rels(governance_decisions_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_meetings_id_idx ON public.payload_locked_documents_rels(meetings_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_meeting_participants_id_idx ON public.payload_locked_documents_rels(meeting_participants_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_votes_id_idx ON public.payload_locked_documents_rels(votes_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_audit_log_id_idx ON public.payload_locked_documents_rels(audit_log_id);

ROLLBACK;