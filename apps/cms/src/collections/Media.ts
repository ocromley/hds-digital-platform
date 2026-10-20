import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",

  admin: {
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "updatedAt"],
  },

  access: {
    read: () => true,

    create: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",

    update: ({ req }) =>
      req.user?.role === "admin" || req.user?.role === "editor",

    delete: ({ req }) => req.user?.role === "admin",
  },

  upload: {
    disableLocalStorage: true,
    staticDir: "media",
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 800,
        height: 600,
        position: "centre",
      },
    ],
  },

  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Alternative text",
    },
    {
      name: "caption",
      type: "textarea",
      label: "Image caption",
    },
  ],
};
