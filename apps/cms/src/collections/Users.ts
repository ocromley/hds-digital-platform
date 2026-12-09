import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  access: {
    create: ({ req }) => req.user?.role === "admin",

    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      return {
        id: {
          equals: req.user.id,
        },
      };
    },

    update: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      return {
        id: {
          equals: req.user.id,
        },
      };
    },

    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "author",
      access: {
        update: ({ req }) => req.user?.role === "admin",
      },
      options: [
        { label: "Author", value: "author" },
        { label: "Editor", value: "editor" },
        { label: "Administrator", value: "admin" },
      ],
    },
  ],
};
