
import type { CollectionConfig } from "payload";

export const Members: CollectionConfig = {
  slug: "members",

  admin: {
    useAsTitle: "displayName",
    defaultColumns: [
      "membershipNumber",
      "displayName",
      "membershipStatus",
      "partyOrganization",
    ],
    group: "Party Structure",
    description:
      "Єдиний реєстр членів Християнсько-Демократичного Союзу.",
  },

  access: {
    read: ({ req }) =>
      req.user
        ? true
        : {
            publicationStatus: {
              equals: "published",
            },
          },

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
      name: "membershipNumber",
      type: "text",
      label: "Номер членського запису",
      unique: true,
      index: true,
      admin: {
        description:
          "Унікальний реєстраційний номер члена ХДС. Не є публічним ідентифікатором.",
      },
      access: {
        read: ({ req }) => Boolean(req.user),
      },
    },

    {
      name: "firstName",
      type: "text",
      required: true,
      label: "Ім'я",
    },

    {
      name: "lastName",
      type: "text",
      required: true,
      label: "Прізвище",
    },

    {
      name: "middleName",
      type: "text",
      label: "По батькові",
    },

    {
      name: "displayName",
      type: "text",
      required: true,
      label: "Повне ім'я для відображення",
      admin: {
        description:
          "Використовується як заголовок запису та для публічного представлення.",
      },
    },

    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Фотографія",
    },

    {
      name: "birthDate",
      type: "date",
      label: "Дата народження",
      access: {
        read: ({ req }) => Boolean(req.user),
      },
      admin: {
        description:
          "Конфіденційне персональне поле. Доступне лише автентифікованим користувачам CMS.",
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd.MM.yyyy",
        },
      },
    },

    {
      name: "partyOrganization",
      type: "relationship",
      relationTo: "party-organizations",
      label: "Партійна організація",
      admin: {
        description:
          "Організація, до якої належить член ХДС. Історію переходів між організаціями надалі слід вести окремо.",
      },
    },

    {
      name: "membershipDate",
      type: "date",
      label: "Дата набуття членства",
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd.MM.yyyy",
        },
      },
    },

    {
      name: "membershipBasis",
      type: "select",
      label: "Підстава членства",
      options: [
        {
          label: "Заява та прийняття до членства",
          value: "application",
        },
        {
          label: "Відновлення членства",
          value: "restoration",
        },
        {
          label: "Інша підстава",
          value: "other",
        },
      ],
    },

    {
      name: "membershipStatus",
      type: "select",
      required: true,
      defaultValue: "active",
      label: "Статус членства",
      options: [
        {
          label: "Кандидат",
          value: "applicant",
        },
        {
          label: "Чинний член",
          value: "active",
        },
        {
          label: "Призупинене членство",
          value: "suspended",
        },
        {
          label: "Членство припинено",
          value: "terminated",
        },
        {
          label: "Історичний запис",
          value: "historical",
        },
      ],
    },

    {
      name: "terminationDate",
      type: "date",
      label: "Дата припинення членства",
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd.MM.yyyy",
        },
        condition: (_, siblingData) =>
          siblingData?.membershipStatus === "terminated",
      },
    },

    {
      name: "publicBiography",
      type: "textarea",
      label: "Публічна біографія",
      access: {
        read: ({ req }) => Boolean(req.user),
      },
    },

    {
      name: "publicEmail",
      type: "email",
      label: "Публічна електронна адреса",
      access: {
        read: ({ req }) => Boolean(req.user),
      },
    },

    {
      name: "publicPhone",
      type: "text",
      label: "Публічний телефон",
      access: {
        read: ({ req }) => Boolean(req.user),
      },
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
