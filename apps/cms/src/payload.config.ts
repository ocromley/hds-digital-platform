
import { cloudinaryStorage } from "payload-storage-cloudinary";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";

import { withAuditHooks } from "./auditHooks.ts";

import { Users } from "./collections/Users.ts";
import { Pages } from "./collections/Pages.ts";
import { News } from "./collections/News.ts";
import { Media } from "./collections/Media.ts";
import { Leadership } from "./collections/Leadership.ts";
import { PartyOrganizations } from "./collections/PartyOrganizations.ts";
import { GoverningBodies } from "./collections/GoverningBodies.ts";
import { Members } from "./collections/Members.ts";
import { BodyMembership } from "./collections/BodyMembership.ts";
import { GovernanceDecisions } from "./collections/GovernanceDecisions.ts";
import { Meetings } from "./collections/Meetings.ts";
import { MeetingParticipants } from "./collections/MeetingParticipants.ts";
import { Votes } from "./collections/Votes.ts";
import { AuditLog } from "./collections/AuditLog.ts";

const auditedCollections = [
  Users,
  Pages,
  News,
  Media,
  Leadership,
  PartyOrganizations,
  GoverningBodies,
  Members,
  BodyMembership,
  GovernanceDecisions,
  Meetings,
  MeetingParticipants,
  Votes,
].map(withAuditHooks);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",

 db: postgresAdapter({
  pool: {
    connectionString: process.env.DATABASE_URI || "",
  },
  push: false,
}),

  admin: {
    user: Users.slug,
  },

  collections: [
    ...auditedCollections,
    AuditLog,
  ],

  plugins: [
    cloudinaryStorage({
      cloudConfig: {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      },
      collections: {
        media: {
          folder: "hds-media",
        },
      },
    }),
  ],
});
