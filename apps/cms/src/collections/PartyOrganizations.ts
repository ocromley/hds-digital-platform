
import type { CollectionConfig } from "payload";

export const PartyOrganizations: CollectionConfig = {
  slug: "party-organizations",

  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "level", "region", "status"],
    group: "Party Structure",
    description:
      "Організаційна структура Християнсько-демократичного союзу.",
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
      label: "Назва організації",
    },
    {
      name: "level",
      type: "select",
      required: true,
      defaultValue: "regional",
      label: "Організаційний рівень",
      options: [
        { label: "Центральний", value: "central" },
        { label: "Крайовий / обласний", value: "regional" },
        { label: "Місцевий", value: "local" },
        { label: "Первинний", value: "primary" },
      ],
    },
    {
      name: "region",
      type: "text",
      label: "Область / край",
    },
    {
      name: "locality",
      type: "text",
      label: "Місто / населений пункт",
    },
    {
      name: "parentOrganization",
      type: "relationship",
      relationTo: "party-organizations",
      label: "Вища організація",
      admin: {
        description:
          "Вкажіть організацію, з якою ця організація пов'язана відповідно до Статуту.",
      },
    },
    {
      name: "legalEntityStatus",
      type: "select",
      label: "Статус юридичної особи",
      defaultValue: "not_confirmed",
      options: [
        { label: "Так", value: "yes" },
        { label: "Ні", value: "no" },
        { label: "Не підтверджено", value: "not_confirmed" },
      ],
      admin: {
        description:
          "Зазначайте статус на підставі документів. Для первинної організації статус юридичної особи не встановлюється.",
      },
    },
    {
      name: "description",
      type: "textarea",
      label: "Опис",
    },
    {
      name: "contactEmail",
      type: "email",
      label: "Публічна електронна адреса",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      label: "Статус публікації",
      options: [
        { label: "Чернетка", value: "draft" },
        { label: "Опубліковано", value: "published" },
      ],
    },
  ],
};
