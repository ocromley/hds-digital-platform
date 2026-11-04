
import type { CollectionConfig } from "payload";

export const BodyMembership: CollectionConfig = {
  slug: "body-memberships",

  admin: {
    useAsTitle: "id",
    defaultColumns: [
      "person",
      "body",
      "membershipCategory",
      "membershipStatus",
    ],
    group: "Party Structure",
    description:
      "Реєстр членства осіб у керівних органах Християнсько-Демократичного Союзу.",
  },

  access: {
    read: ({ req }) =>
      req.user
        ? true
        : { publicationStatus: { equals: "published" } },

    create: ({ req }) =>
      req.user?.role === "admin" ||
      req.user?.role === "editor",

    update: ({ req }) =>
      req.user?.role === "admin" ||
      req.user?.role === "editor",

    delete: ({ req }) =>
      req.user?.role === "admin",
  },

  fields: [
    {
      name: "person",
      type: "relationship",
      relationTo: "members",
      required: true,
      label: "Особа",
    },

    {
      name: "body",
      type: "relationship",
      relationTo: "governing-bodies",
      required: true,
      label: "Керівний орган",
    },

    {
      name: "membershipCategory",
      type: "select",
      required: true,
      label: "Категорія членства",
      options: [
        {
          label: "Виборний член",
          value: "elected",
        },
        {
          label: "Довічний член",
          value: "lifelong",
        },
        {
          label: "За посадою (ex officio)",
          value: "ex_officio",
        },
        {
          label: "Призначений член",
          value: "appointed",
        },
        {
          label: "Делегований член",
          value: "delegated",
        },
        {
          label: "Інша категорія",
          value: "other",
        },
      ],
    },

    {
      name: "membershipBasis",
      type: "select",
      required: true,
      label: "Підстава набуття членства в органі",
      options: [
        {
          label: "Обрання",
          value: "election",
        },
        {
          label: "Статутне право довічного членства",
          value: "statutory_lifetime",
        },
        {
          label: "Набуття відповідної посади",
          value: "office",
        },
        {
          label: "Призначення",
          value: "appointment",
        },
        {
          label: "Делегування",
          value: "delegation",
        },
        {
          label: "Інша підстава",
          value: "other",
        },
      ],
    },

    {
      name: "representationSource",
      type: "select",
      label: "Джерело представництва",
      options: [
        {
          label: "Безпосереднє обрання",
          value: "direct_election",
        },
        {
          label: "Представництво Крайової організації",
          value: "regional_representation",
        },
        {
          label: "Представництво місцевої організації",
          value: "local_representation",
        },
        {
          label: "За посадою",
          value: "ex_officio",
        },
        {
          label: "Довічне членство",
          value: "lifetime",
        },
        {
          label: "Делегування",
          value: "delegation",
        },
        {
          label: "Інше",
          value: "other",
        },
      ],
    },

    {
      name: "representedOrganization",
      type: "relationship",
      relationTo: "party-organizations",
      label: "Організація, яку представляє особа",
    },

    {
      name: "qualifyingPosition",
      type: "relationship",
      relationTo: "leadership",
      label: "Посада, що є підставою членства",
      admin: {
        description:
          "Заповнюється для членства за посадою (ex officio).",
      },
    },

    {
      name: "electionDate",
      type: "date",
      label: "Дата обрання",
    },

    {
      name: "validFrom",
      type: "date",
      required: true,
      label: "Початок членства",
    },

    {
      name: "validUntil",
      type: "date",
      label: "Завершення членства",
    },

    {
      name: "decisionReference",
      type: "text",
      label: "Реквізити рішення",
    },

    {
      name: "supportingDocument",
      type: "upload",
      relationTo: "media",
      label: "Документальне підтвердження",
    },

    {
      name: "membershipStatus",
      type: "select",
      required: true,
      defaultValue: "active",
      label: "Стан членства в органі",
      options: [
        {
          label: "Чинне",
          value: "active",
        },
        {
          label: "Строк завершено",
          value: "completed",
        },
        {
          label: "Призупинене",
          value: "suspended",
        },
        {
          label: "Припинене",
          value: "terminated",
        },
        {
          label: "Скасоване",
          value: "cancelled",
        },
      ],
    },

    {
      name: "terminationDate",
      type: "date",
      label: "Дата припинення членства",
    },

    {
      name: "terminationReason",
      type: "textarea",
      label: "Підстава припинення членства",
    },

    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      label: "Порядок відображення",
    },

    {
      name: "publicationStatus",
      type: "select",
      required: true,
      defaultValue: "draft",
      label: "Статус публікації",
      options: [
        {
          label: "Чернетка",
          value: "draft",
        },
        {
          label: "Опубліковано",
          value: "published",
        },
      ],
    },
  ],
};
