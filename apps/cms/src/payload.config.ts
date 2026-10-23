import { cloudinaryStorage } from "payload-storage-cloudinary";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { Users } from "./collections/Users.ts";
import { Pages } from "./collections/Pages.ts";
import { News } from "./collections/News.ts";
import { Media } from "./collections/Media.ts";
import { Leadership } from "./collections/Leadership.ts";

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
  collections: [Users, Pages, News, Media, Leadership],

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
