
import type { Config as GeneratedConfig } from "../payload-types";

declare module "payload" {
  export interface GeneratedTypes {
    collections: GeneratedConfig["collections"] & {
      "party-organizations": {
        id: number;
        name: string;
        level: "central" | "regional" | "local";
        region?: string | null;
        locality?: string | null;
        parentOrganization?: number | null;
        description?: string | null;
        contactEmail?: string | null;
        status: "draft" | "published";
      };
      "governing-bodies": {
        id: number;
        name: string;S
        organization: number;
        description?: string | null;
        termStart?: string | null;
        termEnd?: string | null;
        status: "draft" | "published";
      };
    };
  }
}
