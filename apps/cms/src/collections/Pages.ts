import type { CollectionConfig } from "payload";
import { lexicalEditor, lexicalHTMLField } from "@payloadcms/richtext-lexical";

export const Pages: CollectionConfig = {
  slug: "pages",

  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "status", "updatedAt"],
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
      name: "title",
      type: "text",
      required: true,
      label: "Page title",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      label: "URL slug",
    },
    {
      name: "description",
      type: "textarea",
      label: "Short description",
    },
    {
      name: "content",
      type: "richText",
      editor: lexicalEditor({}),
      label: "Page content",
    },
    lexicalHTMLField({
      htmlFieldName: "contentHTML",
      lexicalFieldName: "content",
      hidden: true,
      storeInDB: false,
    }),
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
