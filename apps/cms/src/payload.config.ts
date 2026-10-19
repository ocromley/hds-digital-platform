import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { Users } from "./collections/Users.ts";
import { Pages } from "./collections/Pages.ts";
import { News } from "./collections/News.ts";
import { Media } from "./collections/Media.ts";

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  admin: {
    user: Users.slug,
  },
  collections: [Users, Pages, News, Media],
});
