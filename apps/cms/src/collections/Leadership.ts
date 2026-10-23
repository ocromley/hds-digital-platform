import type { CollectionConfig } from "payload";

export const Leadership: CollectionConfig = {
  slug: "leadership",

  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "position", "level", "status"],
  },

  access: {
    read: ({ req }) =>
      req.user ? true : { status: { equals: "published" } },

    create: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",

    update: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",

    delete: ({ req }) => req.user?.role === "admin",
  },

  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Full name",
    },
    {
      name: "position",
      type: "text",
      required: true,
      label: "Position",
    },
    {
      name: "biography",
      type: "textarea",
      label: "Biography",
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Portrait",
    },
    {
      name: "level",
      type: "select",
      required: true,
      defaultValue: "central",
      options: [
        { label: "Central", value: "central" },
        { label: "Regional", value: "regional" },
        { label: "Local", value: "local" },
      ],
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      label: "Display order",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
    },
  ],
};
