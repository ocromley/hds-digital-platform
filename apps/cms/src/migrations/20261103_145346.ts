import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('author', 'editor', 'admin');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_media_cloudinary_type" AS ENUM('upload', 'authenticated');
  CREATE TYPE "public"."enum_media_sizes_thumbnail_cloudinary_type" AS ENUM('upload', 'authenticated');
  CREATE TYPE "public"."enum_media_sizes_card_cloudinary_type" AS ENUM('upload', 'authenticated');
  CREATE TYPE "public"."enum_leadership_position_type" AS ENUM('elected', 'appointed', 'ex_officio', 'acting', 'other');
  CREATE TYPE "public"."enum_leadership_level" AS ENUM('central', 'regional', 'local', 'primary');
  CREATE TYPE "public"."enum_leadership_appointment_method" AS ENUM('election', 'appointment', 'ex_officio', 'delegation', 'acting_assignment', 'other');
  CREATE TYPE "public"."enum_leadership_appointment_status" AS ENUM('planned', 'active', 'completed', 'terminated_early', 'suspended', 'cancelled');
  CREATE TYPE "public"."enum_leadership_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_party_organizations_level" AS ENUM('central', 'regional', 'local', 'primary');
  CREATE TYPE "public"."enum_party_organizations_legal_entity_status" AS ENUM('yes', 'no', 'not_confirmed');
  CREATE TYPE "public"."enum_party_organizations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_governing_bodies_body_type" AS ENUM('general_assembly', 'president', 'vice_president', 'general_collegium', 'senate', 'sejm', 'general_treasury', 'general_treasurer', 'general_secretariat', 'general_secretary', 'ombudsman', 'general_inspection', 'other');
  CREATE TYPE "public"."enum_governing_bodies_curia" AS ENUM('senate', 'sejm', 'not_applicable');
  CREATE TYPE "public"."enum_governing_bodies_formation_method" AS ENUM('election', 'appointment', 'ex_officio', 'decision', 'other');
  CREATE TYPE "public"."enum_governing_bodies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_members_membership_basis" AS ENUM('application', 'restoration', 'other');
  CREATE TYPE "public"."enum_members_membership_status" AS ENUM('applicant', 'active', 'suspended', 'terminated', 'historical');
  CREATE TYPE "public"."enum_members_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_body_memberships_membership_category" AS ENUM('elected', 'lifelong', 'ex_officio', 'appointed', 'delegated', 'other');
  CREATE TYPE "public"."enum_body_memberships_membership_basis" AS ENUM('election', 'statutory_lifetime', 'office', 'appointment', 'delegation', 'other');
  CREATE TYPE "public"."enum_body_memberships_representation_source" AS ENUM('direct_election', 'regional_representation', 'local_representation', 'ex_officio', 'lifetime', 'delegation', 'other');
  CREATE TYPE "public"."enum_body_memberships_membership_status" AS ENUM('active', 'completed', 'suspended', 'terminated', 'cancelled');
  CREATE TYPE "public"."enum_body_memberships_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_governance_decisions_decision_type" AS ENUM('resolution', 'decree', 'edict', 'directive', 'order', 'ordinance', 'decision', 'minutes', 'other');
  CREATE TYPE "public"."enum_governance_decisions_decision_status" AS ENUM('draft', 'adopted', 'effective', 'expired', 'repealed', 'superseded');
  CREATE TYPE "public"."enum_governance_decisions_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_meetings_meeting_type" AS ENUM('regular', 'extraordinary', 'constituent', 'reporting', 'electoral', 'joint', 'other');
  CREATE TYPE "public"."enum_meetings_meeting_format" AS ENUM('in_person', 'remote', 'hybrid');
  CREATE TYPE "public"."enum_meetings_meeting_status" AS ENUM('planned', 'convened', 'in_progress', 'completed', 'postponed', 'cancelled');
  CREATE TYPE "public"."enum_meetings_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_meeting_participants_participation_basis" AS ENUM('body_membership', 'delegation', 'ex_officio', 'invitation', 'other');
  CREATE TYPE "public"."enum_meeting_participants_participation_role" AS ENUM('regular', 'reserve_delegate', 'guest', 'rapporteur', 'secretary', 'observer');
  CREATE TYPE "public"."enum_meeting_participants_voting_right_basis" AS ENUM('body_membership', 'statutory_authority', 'delegation', 'other');
  CREATE TYPE "public"."enum_meeting_participants_attendance_status" AS ENUM('not_registered', 'present', 'absent', 'left_early', 'remote', 'withdrawn');
  CREATE TYPE "public"."enum_meeting_participants_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_votes_voting_method" AS ENUM('open', 'roll_call', 'secret', 'electronic');
  CREATE TYPE "public"."enum_votes_threshold_type" AS ENUM('simple_majority', 'absolute_majority', 'qualified_majority', 'unanimity', 'other');
  CREATE TYPE "public"."enum_votes_voting_result" AS ENUM('approved', 'rejected', 'deferred', 'cancelled', 'undetermined');
  CREATE TYPE "public"."enum_votes_publication_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_audit_log_action" AS ENUM('create', 'update', 'delete', 'login', 'logout', 'system', 'other');
  CREATE TYPE "public"."enum_audit_log_event_status" AS ENUM('success', 'failure', 'denied');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_users_role" DEFAULT 'author' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"content" jsonb,
  	"content_h_t_m_l" varchar,
  	"status" "enum_pages_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "news" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"content" jsonb,
  	"content_h_t_m_l" varchar,
  	"featured_image_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"status" "enum_news_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"cloudinary_public_id" varchar,
  	"cloudinary_url" varchar,
  	"cloudinary_resource_type" varchar,
  	"cloudinary_format" varchar,
  	"cloudinary_version" numeric,
  	"cloudinary_type" "enum_media_cloudinary_type",
  	"original_url" varchar,
  	"transformed_url" varchar,
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_cloudinary_public_id" varchar,
  	"sizes_thumbnail_cloudinary_url" varchar,
  	"sizes_thumbnail_cloudinary_resource_type" varchar,
  	"sizes_thumbnail_cloudinary_format" varchar,
  	"sizes_thumbnail_cloudinary_version" numeric,
  	"sizes_thumbnail_cloudinary_type" "enum_media_sizes_thumbnail_cloudinary_type",
  	"sizes_thumbnail_original_url" varchar,
  	"sizes_thumbnail_transformed_url" varchar,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_cloudinary_public_id" varchar,
  	"sizes_card_cloudinary_url" varchar,
  	"sizes_card_cloudinary_resource_type" varchar,
  	"sizes_card_cloudinary_format" varchar,
  	"sizes_card_cloudinary_version" numeric,
  	"sizes_card_cloudinary_type" "enum_media_sizes_card_cloudinary_type",
  	"sizes_card_original_url" varchar,
  	"sizes_card_transformed_url" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar
  );
  
  CREATE TABLE "leadership" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"biography" varchar,
  	"photo_id" integer,
  	"person_id" integer,
  	"position" varchar NOT NULL,
  	"position_code" varchar,
  	"position_type" "enum_leadership_position_type",
  	"level" "enum_leadership_level" DEFAULT 'central' NOT NULL,
  	"organization_id" integer,
  	"governing_body_id" integer,
  	"appointment_method" "enum_leadership_appointment_method",
  	"appointment_date" timestamp(3) with time zone,
  	"effective_date" timestamp(3) with time zone,
  	"term_start" timestamp(3) with time zone,
  	"term_end" timestamp(3) with time zone,
  	"acting_status" boolean DEFAULT false,
  	"appointment_document_id" integer,
  	"predecessor_id" integer,
  	"successor_id" integer,
  	"termination_date" timestamp(3) with time zone,
  	"termination_document_id" integer,
  	"termination_reason" varchar,
  	"appointment_status" "enum_leadership_appointment_status" DEFAULT 'planned',
  	"public_email" varchar,
  	"public_phone" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"status" "enum_leadership_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "party_organizations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"level" "enum_party_organizations_level" DEFAULT 'regional' NOT NULL,
  	"region" varchar,
  	"locality" varchar,
  	"parent_organization_id" integer,
  	"legal_entity_status" "enum_party_organizations_legal_entity_status" DEFAULT 'not_confirmed',
  	"description" varchar,
  	"contact_email" varchar,
  	"status" "enum_party_organizations_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "governing_bodies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"body_type" "enum_governing_bodies_body_type" NOT NULL,
  	"curia" "enum_governing_bodies_curia",
  	"organization_id" integer NOT NULL,
  	"formation_method" "enum_governing_bodies_formation_method",
  	"description" varchar,
  	"term_start" timestamp(3) with time zone,
  	"term_end" timestamp(3) with time zone,
  	"supporting_document" varchar,
  	"status" "enum_governing_bodies_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"membership_number" varchar,
  	"first_name" varchar NOT NULL,
  	"last_name" varchar NOT NULL,
  	"middle_name" varchar,
  	"display_name" varchar NOT NULL,
  	"photo_id" integer,
  	"birth_date" timestamp(3) with time zone,
  	"party_organization_id" integer,
  	"membership_date" timestamp(3) with time zone,
  	"membership_basis" "enum_members_membership_basis",
  	"membership_status" "enum_members_membership_status" DEFAULT 'active' NOT NULL,
  	"termination_date" timestamp(3) with time zone,
  	"public_biography" varchar,
  	"public_email" varchar,
  	"public_phone" varchar,
  	"publication_status" "enum_members_publication_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "body_memberships" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"body_id" integer NOT NULL,
  	"membership_category" "enum_body_memberships_membership_category" NOT NULL,
  	"membership_basis" "enum_body_memberships_membership_basis" NOT NULL,
  	"representation_source" "enum_body_memberships_representation_source",
  	"represented_organization_id" integer,
  	"qualifying_position_id" integer,
  	"election_date" timestamp(3) with time zone,
  	"valid_from" timestamp(3) with time zone NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"decision_reference" varchar,
  	"supporting_document_id" integer,
  	"membership_status" "enum_body_memberships_membership_status" DEFAULT 'active' NOT NULL,
  	"termination_date" timestamp(3) with time zone,
  	"termination_reason" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"publication_status" "enum_body_memberships_publication_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "governance_decisions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"decision_number" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"decision_type" "enum_governance_decisions_decision_type" NOT NULL,
  	"issuing_body_id" integer,
  	"issuing_person_id" integer,
  	"issuing_position_id" integer,
  	"decision_date" timestamp(3) with time zone NOT NULL,
  	"effective_date" timestamp(3) with time zone,
  	"subject" varchar,
  	"summary" varchar,
  	"related_person_id" integer,
  	"related_body_id" integer,
  	"document_id" integer,
  	"additional_notes" varchar,
  	"decision_status" "enum_governance_decisions_decision_status" DEFAULT 'adopted' NOT NULL,
  	"publication_status" "enum_governance_decisions_publication_status" DEFAULT 'draft' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "meetings_agenda" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_number" numeric NOT NULL,
  	"item_title" varchar NOT NULL,
  	"item_description" varchar,
  	"rapporteur_id" integer
  );
  
  CREATE TABLE "meetings_supporting_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"document_id" integer NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "meetings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"meeting_number" varchar,
  	"governing_body_id" integer NOT NULL,
  	"meeting_type" "enum_meetings_meeting_type" NOT NULL,
  	"meeting_date" timestamp(3) with time zone NOT NULL,
  	"end_date" timestamp(3) with time zone,
  	"meeting_format" "enum_meetings_meeting_format" NOT NULL,
  	"location" varchar,
  	"remote_platform" varchar,
  	"convener_id" integer,
  	"chairperson_id" integer,
  	"convocation_date" timestamp(3) with time zone,
  	"notification_date" timestamp(3) with time zone,
  	"quorum_required_participants" numeric,
  	"quorum_registered_participants" numeric,
  	"quorum_quorum_confirmed" boolean DEFAULT false,
  	"quorum_quorum_notes" varchar,
  	"minutes_id" integer,
  	"meeting_status" "enum_meetings_meeting_status" DEFAULT 'planned' NOT NULL,
  	"meeting_summary" varchar,
  	"additional_notes" varchar,
  	"publication_status" "enum_meetings_publication_status" DEFAULT 'draft' NOT NULL,
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "meetings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"governance_decisions_id" integer
  );
  
  CREATE TABLE "meeting_participants" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meeting_id" integer NOT NULL,
  	"person_id" integer NOT NULL,
  	"participation_basis" "enum_meeting_participants_participation_basis" NOT NULL,
  	"body_membership_id" integer,
  	"represented_organization_id" integer,
  	"qualifying_position_id" integer,
  	"participation_role" "enum_meeting_participants_participation_role" DEFAULT 'regular' NOT NULL,
  	"voting_right" boolean DEFAULT false,
  	"voting_right_basis" "enum_meeting_participants_voting_right_basis",
  	"attendance_status" "enum_meeting_participants_attendance_status" DEFAULT 'not_registered' NOT NULL,
  	"registration_time" timestamp(3) with time zone,
  	"departure_time" timestamp(3) with time zone,
  	"participation_notes" varchar,
  	"supporting_document_id" integer,
  	"publication_status" "enum_meeting_participants_publication_status" DEFAULT 'draft' NOT NULL,
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "votes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"vote_number" varchar,
  	"meeting_id" integer NOT NULL,
  	"decision_id" integer,
  	"agenda_item" varchar,
  	"voting_method" "enum_votes_voting_method" NOT NULL,
  	"vote_date" timestamp(3) with time zone,
  	"eligible_voters" numeric NOT NULL,
  	"registered_voters" numeric NOT NULL,
  	"votes_cast" numeric NOT NULL,
  	"votes_for" numeric NOT NULL,
  	"votes_against" numeric NOT NULL,
  	"votes_abstained" numeric NOT NULL,
  	"invalid_ballots" numeric DEFAULT 0,
  	"threshold_type" "enum_votes_threshold_type",
  	"required_percentage" numeric,
  	"voting_result" "enum_votes_voting_result" NOT NULL,
  	"result_notes" varchar,
  	"secret_ballot_ballot_count" numeric,
  	"secret_ballot_returned_ballots" numeric,
  	"secret_ballot_counting_commission" varchar,
  	"secret_ballot_counting_protocol_id" integer,
  	"supporting_document_id" integer,
  	"additional_notes" varchar,
  	"publication_status" "enum_votes_publication_status" DEFAULT 'draft' NOT NULL,
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_log" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"event_title" varchar NOT NULL,
  	"action" "enum_audit_log_action" NOT NULL,
  	"user_id" integer,
  	"actor_name" varchar,
  	"collection_name" varchar NOT NULL,
  	"document_i_d" varchar,
  	"document_title" varchar,
  	"changes" jsonb,
  	"request_info_ip_address" varchar,
  	"request_info_user_agent" varchar,
  	"request_info_request_i_d" varchar,
  	"event_status" "enum_audit_log_event_status" DEFAULT 'success' NOT NULL,
  	"error_message" varchar,
  	"metadata" jsonb,
  	"occurred_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"pages_id" integer,
  	"news_id" integer,
  	"media_id" integer,
  	"leadership_id" integer,
  	"party_organizations_id" integer,
  	"governing_bodies_id" integer,
  	"members_id" integer,
  	"body_memberships_id" integer,
  	"governance_decisions_id" integer,
  	"meetings_id" integer,
  	"meeting_participants_id" integer,
  	"votes_id" integer,
  	"audit_log_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news" ADD CONSTRAINT "news_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_person_id_members_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_organization_id_party_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_governing_body_id_governing_bodies_id_fk" FOREIGN KEY ("governing_body_id") REFERENCES "public"."governing_bodies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_appointment_document_id_media_id_fk" FOREIGN KEY ("appointment_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_predecessor_id_leadership_id_fk" FOREIGN KEY ("predecessor_id") REFERENCES "public"."leadership"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_successor_id_leadership_id_fk" FOREIGN KEY ("successor_id") REFERENCES "public"."leadership"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_termination_document_id_media_id_fk" FOREIGN KEY ("termination_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "party_organizations" ADD CONSTRAINT "party_organizations_parent_organization_id_party_organizations_id_fk" FOREIGN KEY ("parent_organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governing_bodies" ADD CONSTRAINT "governing_bodies_organization_id_party_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "members" ADD CONSTRAINT "members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "members" ADD CONSTRAINT "members_party_organization_id_party_organizations_id_fk" FOREIGN KEY ("party_organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "body_memberships" ADD CONSTRAINT "body_memberships_person_id_members_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "body_memberships" ADD CONSTRAINT "body_memberships_body_id_governing_bodies_id_fk" FOREIGN KEY ("body_id") REFERENCES "public"."governing_bodies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "body_memberships" ADD CONSTRAINT "body_memberships_represented_organization_id_party_organizations_id_fk" FOREIGN KEY ("represented_organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "body_memberships" ADD CONSTRAINT "body_memberships_qualifying_position_id_leadership_id_fk" FOREIGN KEY ("qualifying_position_id") REFERENCES "public"."leadership"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "body_memberships" ADD CONSTRAINT "body_memberships_supporting_document_id_media_id_fk" FOREIGN KEY ("supporting_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_issuing_body_id_governing_bodies_id_fk" FOREIGN KEY ("issuing_body_id") REFERENCES "public"."governing_bodies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_issuing_person_id_members_id_fk" FOREIGN KEY ("issuing_person_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_issuing_position_id_leadership_id_fk" FOREIGN KEY ("issuing_position_id") REFERENCES "public"."leadership"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_related_person_id_members_id_fk" FOREIGN KEY ("related_person_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_related_body_id_governing_bodies_id_fk" FOREIGN KEY ("related_body_id") REFERENCES "public"."governing_bodies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "governance_decisions" ADD CONSTRAINT "governance_decisions_document_id_media_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings_agenda" ADD CONSTRAINT "meetings_agenda_rapporteur_id_members_id_fk" FOREIGN KEY ("rapporteur_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings_agenda" ADD CONSTRAINT "meetings_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."meetings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "meetings_supporting_documents" ADD CONSTRAINT "meetings_supporting_documents_document_id_media_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings_supporting_documents" ADD CONSTRAINT "meetings_supporting_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."meetings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "meetings" ADD CONSTRAINT "meetings_governing_body_id_governing_bodies_id_fk" FOREIGN KEY ("governing_body_id") REFERENCES "public"."governing_bodies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings" ADD CONSTRAINT "meetings_convener_id_members_id_fk" FOREIGN KEY ("convener_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings" ADD CONSTRAINT "meetings_chairperson_id_members_id_fk" FOREIGN KEY ("chairperson_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings" ADD CONSTRAINT "meetings_minutes_id_media_id_fk" FOREIGN KEY ("minutes_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meetings_rels" ADD CONSTRAINT "meetings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."meetings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "meetings_rels" ADD CONSTRAINT "meetings_rels_governance_decisions_fk" FOREIGN KEY ("governance_decisions_id") REFERENCES "public"."governance_decisions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_meeting_id_meetings_id_fk" FOREIGN KEY ("meeting_id") REFERENCES "public"."meetings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_person_id_members_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_body_membership_id_body_memberships_id_fk" FOREIGN KEY ("body_membership_id") REFERENCES "public"."body_memberships"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_represented_organization_id_party_organizations_id_fk" FOREIGN KEY ("represented_organization_id") REFERENCES "public"."party_organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_qualifying_position_id_leadership_id_fk" FOREIGN KEY ("qualifying_position_id") REFERENCES "public"."leadership"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_participants" ADD CONSTRAINT "meeting_participants_supporting_document_id_media_id_fk" FOREIGN KEY ("supporting_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "votes" ADD CONSTRAINT "votes_meeting_id_meetings_id_fk" FOREIGN KEY ("meeting_id") REFERENCES "public"."meetings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "votes" ADD CONSTRAINT "votes_decision_id_governance_decisions_id_fk" FOREIGN KEY ("decision_id") REFERENCES "public"."governance_decisions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "votes" ADD CONSTRAINT "votes_secret_ballot_counting_protocol_id_media_id_fk" FOREIGN KEY ("secret_ballot_counting_protocol_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "votes" ADD CONSTRAINT "votes_supporting_document_id_media_id_fk" FOREIGN KEY ("supporting_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leadership_fk" FOREIGN KEY ("leadership_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_party_organizations_fk" FOREIGN KEY ("party_organizations_id") REFERENCES "public"."party_organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_governing_bodies_fk" FOREIGN KEY ("governing_bodies_id") REFERENCES "public"."governing_bodies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_members_fk" FOREIGN KEY ("members_id") REFERENCES "public"."members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_body_memberships_fk" FOREIGN KEY ("body_memberships_id") REFERENCES "public"."body_memberships"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_governance_decisions_fk" FOREIGN KEY ("governance_decisions_id") REFERENCES "public"."governance_decisions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_meetings_fk" FOREIGN KEY ("meetings_id") REFERENCES "public"."meetings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_meeting_participants_fk" FOREIGN KEY ("meeting_participants_id") REFERENCES "public"."meeting_participants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_votes_fk" FOREIGN KEY ("votes_id") REFERENCES "public"."votes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_log_fk" FOREIGN KEY ("audit_log_id") REFERENCES "public"."audit_log"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE UNIQUE INDEX "news_slug_idx" ON "news" USING btree ("slug");
  CREATE INDEX "news_featured_image_idx" ON "news" USING btree ("featured_image_id");
  CREATE INDEX "news_updated_at_idx" ON "news" USING btree ("updated_at");
  CREATE INDEX "news_created_at_idx" ON "news" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "leadership_photo_idx" ON "leadership" USING btree ("photo_id");
  CREATE INDEX "leadership_person_idx" ON "leadership" USING btree ("person_id");
  CREATE INDEX "leadership_organization_idx" ON "leadership" USING btree ("organization_id");
  CREATE INDEX "leadership_governing_body_idx" ON "leadership" USING btree ("governing_body_id");
  CREATE INDEX "leadership_appointment_document_idx" ON "leadership" USING btree ("appointment_document_id");
  CREATE INDEX "leadership_predecessor_idx" ON "leadership" USING btree ("predecessor_id");
  CREATE INDEX "leadership_successor_idx" ON "leadership" USING btree ("successor_id");
  CREATE INDEX "leadership_termination_document_idx" ON "leadership" USING btree ("termination_document_id");
  CREATE INDEX "leadership_updated_at_idx" ON "leadership" USING btree ("updated_at");
  CREATE INDEX "leadership_created_at_idx" ON "leadership" USING btree ("created_at");
  CREATE INDEX "party_organizations_parent_organization_idx" ON "party_organizations" USING btree ("parent_organization_id");
  CREATE INDEX "party_organizations_updated_at_idx" ON "party_organizations" USING btree ("updated_at");
  CREATE INDEX "party_organizations_created_at_idx" ON "party_organizations" USING btree ("created_at");
  CREATE INDEX "governing_bodies_organization_idx" ON "governing_bodies" USING btree ("organization_id");
  CREATE INDEX "governing_bodies_updated_at_idx" ON "governing_bodies" USING btree ("updated_at");
  CREATE INDEX "governing_bodies_created_at_idx" ON "governing_bodies" USING btree ("created_at");
  CREATE UNIQUE INDEX "members_membership_number_idx" ON "members" USING btree ("membership_number");
  CREATE INDEX "members_photo_idx" ON "members" USING btree ("photo_id");
  CREATE INDEX "members_party_organization_idx" ON "members" USING btree ("party_organization_id");
  CREATE INDEX "members_updated_at_idx" ON "members" USING btree ("updated_at");
  CREATE INDEX "members_created_at_idx" ON "members" USING btree ("created_at");
  CREATE INDEX "body_memberships_person_idx" ON "body_memberships" USING btree ("person_id");
  CREATE INDEX "body_memberships_body_idx" ON "body_memberships" USING btree ("body_id");
  CREATE INDEX "body_memberships_represented_organization_idx" ON "body_memberships" USING btree ("represented_organization_id");
  CREATE INDEX "body_memberships_qualifying_position_idx" ON "body_memberships" USING btree ("qualifying_position_id");
  CREATE INDEX "body_memberships_supporting_document_idx" ON "body_memberships" USING btree ("supporting_document_id");
  CREATE INDEX "body_memberships_updated_at_idx" ON "body_memberships" USING btree ("updated_at");
  CREATE INDEX "body_memberships_created_at_idx" ON "body_memberships" USING btree ("created_at");
  CREATE INDEX "governance_decisions_issuing_body_idx" ON "governance_decisions" USING btree ("issuing_body_id");
  CREATE INDEX "governance_decisions_issuing_person_idx" ON "governance_decisions" USING btree ("issuing_person_id");
  CREATE INDEX "governance_decisions_issuing_position_idx" ON "governance_decisions" USING btree ("issuing_position_id");
  CREATE INDEX "governance_decisions_related_person_idx" ON "governance_decisions" USING btree ("related_person_id");
  CREATE INDEX "governance_decisions_related_body_idx" ON "governance_decisions" USING btree ("related_body_id");
  CREATE INDEX "governance_decisions_document_idx" ON "governance_decisions" USING btree ("document_id");
  CREATE INDEX "governance_decisions_updated_at_idx" ON "governance_decisions" USING btree ("updated_at");
  CREATE INDEX "governance_decisions_created_at_idx" ON "governance_decisions" USING btree ("created_at");
  CREATE INDEX "meetings_agenda_order_idx" ON "meetings_agenda" USING btree ("_order");
  CREATE INDEX "meetings_agenda_parent_id_idx" ON "meetings_agenda" USING btree ("_parent_id");
  CREATE INDEX "meetings_agenda_rapporteur_idx" ON "meetings_agenda" USING btree ("rapporteur_id");
  CREATE INDEX "meetings_supporting_documents_order_idx" ON "meetings_supporting_documents" USING btree ("_order");
  CREATE INDEX "meetings_supporting_documents_parent_id_idx" ON "meetings_supporting_documents" USING btree ("_parent_id");
  CREATE INDEX "meetings_supporting_documents_document_idx" ON "meetings_supporting_documents" USING btree ("document_id");
  CREATE INDEX "meetings_governing_body_idx" ON "meetings" USING btree ("governing_body_id");
  CREATE INDEX "meetings_convener_idx" ON "meetings" USING btree ("convener_id");
  CREATE INDEX "meetings_chairperson_idx" ON "meetings" USING btree ("chairperson_id");
  CREATE INDEX "meetings_minutes_idx" ON "meetings" USING btree ("minutes_id");
  CREATE INDEX "meetings_updated_at_idx" ON "meetings" USING btree ("updated_at");
  CREATE INDEX "meetings_created_at_idx" ON "meetings" USING btree ("created_at");
  CREATE INDEX "meetings_rels_order_idx" ON "meetings_rels" USING btree ("order");
  CREATE INDEX "meetings_rels_parent_idx" ON "meetings_rels" USING btree ("parent_id");
  CREATE INDEX "meetings_rels_path_idx" ON "meetings_rels" USING btree ("path");
  CREATE INDEX "meetings_rels_governance_decisions_id_idx" ON "meetings_rels" USING btree ("governance_decisions_id");
  CREATE INDEX "meeting_participants_meeting_idx" ON "meeting_participants" USING btree ("meeting_id");
  CREATE INDEX "meeting_participants_person_idx" ON "meeting_participants" USING btree ("person_id");
  CREATE INDEX "meeting_participants_body_membership_idx" ON "meeting_participants" USING btree ("body_membership_id");
  CREATE INDEX "meeting_participants_represented_organization_idx" ON "meeting_participants" USING btree ("represented_organization_id");
  CREATE INDEX "meeting_participants_qualifying_position_idx" ON "meeting_participants" USING btree ("qualifying_position_id");
  CREATE INDEX "meeting_participants_supporting_document_idx" ON "meeting_participants" USING btree ("supporting_document_id");
  CREATE INDEX "meeting_participants_updated_at_idx" ON "meeting_participants" USING btree ("updated_at");
  CREATE INDEX "meeting_participants_created_at_idx" ON "meeting_participants" USING btree ("created_at");
  CREATE INDEX "votes_meeting_idx" ON "votes" USING btree ("meeting_id");
  CREATE INDEX "votes_decision_idx" ON "votes" USING btree ("decision_id");
  CREATE INDEX "votes_secret_ballot_secret_ballot_counting_protocol_idx" ON "votes" USING btree ("secret_ballot_counting_protocol_id");
  CREATE INDEX "votes_supporting_document_idx" ON "votes" USING btree ("supporting_document_id");
  CREATE INDEX "votes_updated_at_idx" ON "votes" USING btree ("updated_at");
  CREATE INDEX "votes_created_at_idx" ON "votes" USING btree ("created_at");
  CREATE INDEX "audit_log_user_idx" ON "audit_log" USING btree ("user_id");
  CREATE INDEX "audit_log_updated_at_idx" ON "audit_log" USING btree ("updated_at");
  CREATE INDEX "audit_log_created_at_idx" ON "audit_log" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_leadership_id_idx" ON "payload_locked_documents_rels" USING btree ("leadership_id");
  CREATE INDEX "payload_locked_documents_rels_party_organizations_id_idx" ON "payload_locked_documents_rels" USING btree ("party_organizations_id");
  CREATE INDEX "payload_locked_documents_rels_governing_bodies_id_idx" ON "payload_locked_documents_rels" USING btree ("governing_bodies_id");
  CREATE INDEX "payload_locked_documents_rels_members_id_idx" ON "payload_locked_documents_rels" USING btree ("members_id");
  CREATE INDEX "payload_locked_documents_rels_body_memberships_id_idx" ON "payload_locked_documents_rels" USING btree ("body_memberships_id");
  CREATE INDEX "payload_locked_documents_rels_governance_decisions_id_idx" ON "payload_locked_documents_rels" USING btree ("governance_decisions_id");
  CREATE INDEX "payload_locked_documents_rels_meetings_id_idx" ON "payload_locked_documents_rels" USING btree ("meetings_id");
  CREATE INDEX "payload_locked_documents_rels_meeting_participants_id_idx" ON "payload_locked_documents_rels" USING btree ("meeting_participants_id");
  CREATE INDEX "payload_locked_documents_rels_votes_id_idx" ON "payload_locked_documents_rels" USING btree ("votes_id");
  CREATE INDEX "payload_locked_documents_rels_audit_log_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_log_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "news" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "leadership" CASCADE;
  DROP TABLE "party_organizations" CASCADE;
  DROP TABLE "governing_bodies" CASCADE;
  DROP TABLE "members" CASCADE;
  DROP TABLE "body_memberships" CASCADE;
  DROP TABLE "governance_decisions" CASCADE;
  DROP TABLE "meetings_agenda" CASCADE;
  DROP TABLE "meetings_supporting_documents" CASCADE;
  DROP TABLE "meetings" CASCADE;
  DROP TABLE "meetings_rels" CASCADE;
  DROP TABLE "meeting_participants" CASCADE;
  DROP TABLE "votes" CASCADE;
  DROP TABLE "audit_log" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum_news_status";
  DROP TYPE "public"."enum_media_cloudinary_type";
  DROP TYPE "public"."enum_media_sizes_thumbnail_cloudinary_type";
  DROP TYPE "public"."enum_media_sizes_card_cloudinary_type";
  DROP TYPE "public"."enum_leadership_position_type";
  DROP TYPE "public"."enum_leadership_level";
  DROP TYPE "public"."enum_leadership_appointment_method";
  DROP TYPE "public"."enum_leadership_appointment_status";
  DROP TYPE "public"."enum_leadership_status";
  DROP TYPE "public"."enum_party_organizations_level";
  DROP TYPE "public"."enum_party_organizations_legal_entity_status";
  DROP TYPE "public"."enum_party_organizations_status";
  DROP TYPE "public"."enum_governing_bodies_body_type";
  DROP TYPE "public"."enum_governing_bodies_curia";
  DROP TYPE "public"."enum_governing_bodies_formation_method";
  DROP TYPE "public"."enum_governing_bodies_status";
  DROP TYPE "public"."enum_members_membership_basis";
  DROP TYPE "public"."enum_members_membership_status";
  DROP TYPE "public"."enum_members_publication_status";
  DROP TYPE "public"."enum_body_memberships_membership_category";
  DROP TYPE "public"."enum_body_memberships_membership_basis";
  DROP TYPE "public"."enum_body_memberships_representation_source";
  DROP TYPE "public"."enum_body_memberships_membership_status";
  DROP TYPE "public"."enum_body_memberships_publication_status";
  DROP TYPE "public"."enum_governance_decisions_decision_type";
  DROP TYPE "public"."enum_governance_decisions_decision_status";
  DROP TYPE "public"."enum_governance_decisions_publication_status";
  DROP TYPE "public"."enum_meetings_meeting_type";
  DROP TYPE "public"."enum_meetings_meeting_format";
  DROP TYPE "public"."enum_meetings_meeting_status";
  DROP TYPE "public"."enum_meetings_publication_status";
  DROP TYPE "public"."enum_meeting_participants_participation_basis";
  DROP TYPE "public"."enum_meeting_participants_participation_role";
  DROP TYPE "public"."enum_meeting_participants_voting_right_basis";
  DROP TYPE "public"."enum_meeting_participants_attendance_status";
  DROP TYPE "public"."enum_meeting_participants_publication_status";
  DROP TYPE "public"."enum_votes_voting_method";
  DROP TYPE "public"."enum_votes_threshold_type";
  DROP TYPE "public"."enum_votes_voting_result";
  DROP TYPE "public"."enum_votes_publication_status";
  DROP TYPE "public"."enum_audit_log_action";
  DROP TYPE "public"."enum_audit_log_event_status";`)
}
