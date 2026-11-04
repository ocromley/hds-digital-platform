
import type { CollectionConfig } from "payload";

export const Leadership: CollectionConfig = {
  slug: "leadership",

  admin: {
    useAsTitle: "name",
    defaultColumns: [
      "name",
      "position",
      "positionCode",
      "level",
      "appointmentStatus",
      "status",
    ],
    group: "Party Structure",
    description:
      "Реєстр посад, обрань і призначень у Християнсько-Демократичному Союзі.",
  },

  access: {
    read: ({ req }) =>
      req.user
        ? true
        : { status: { equals: "published" } },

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
    // LEGACY PERSONAL INFORMATION

    {
      name: "name",
      type: "text",
      required: true,
      label: "ПІБ",
    },

    {
      name: "biography",
      type: "textarea",
      label: "Біографія",
    },

    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Портрет",
    },

    // PERSON RELATIONSHIP

    {
      name: "person",
      type: "relationship",
      relationTo: "members",
      label: "Особа з реєстру членів ХДС",
      admin: {
        description:
          "Зв'язок із єдиним реєстром осіб. Для історичних записів поле може залишатися незаповненим до перевірки.",
      },
    },

    // POSITION

    {
      name: "position",
      type: "text",
      required: true,
      label: "Назва посади",
    },

    {
      name: "positionCode",
      type: "text",
      label: "Системний код посади",
      admin: {
        description:
          "Наприклад: president, senate_marshal, general_secretary.",
      },
    },

    {
      name: "positionType",
      type: "select",
      label: "Категорія посади",
      options: [
        {
          label: "Виборна",
          value: "elected",
        },
        {
          label: "Призначувана",
          value: "appointed",
        },
        {
          label: "За посадою",
          value: "ex_officio",
        },
        {
          label: "Тимчасове виконання обов'язків",
          value: "acting",
        },
        {
          label: "Інша",
          value: "other",
        },
      ],
    },

    // ORGANIZATIONAL LEVEL

    {
      name: "level",
      type: "select",
      required: true,
      defaultValue: "central",
      label: "Організаційний рівень",
      options: [
        {
          label: "Центральний",
          value: "central",
        },
        {
          label: "Крайовий",
          value: "regional",
        },
        {
          label: "Місцевий",
          value: "local",
        },
        {
          label: "Первинний",
          value: "primary",
        },
      ],
    },

    {
      name: "organization",
      type: "relationship",
      relationTo: "party-organizations",
      label: "Партійна організація",
    },

    {
      name: "governingBody",
      type: "relationship",
      relationTo: "governing-bodies",
      label: "Керівний орган",
    },

    // APPOINTMENT INFORMATION

    {
      name: "appointmentMethod",
      type: "select",
      label: "Спосіб набуття посади",
      options: [
        {
          label: "Обрання",
          value: "election",
        },
        {
          label: "Призначення",
          value: "appointment",
        },
        {
          label: "За посадою",
          value: "ex_officio",
        },
        {
          label: "Делегування",
          value: "delegation",
        },
        {
          label: "Тимчасове покладення обов'язків",
          value: "acting_assignment",
        },
        {
          label: "Інше",
          value: "other",
        },
      ],
    },

    {
      name: "appointmentDate",
      type: "date",
      label: "Дата обрання або призначення",
    },

    {
      name: "effectiveDate",
      type: "date",
      label: "Дата набуття повноважень",
    },

    // TERM OF OFFICE

    {
      name: "termStart",
      type: "date",
      label: "Початок строку повноважень",
    },

    {
      name: "termEnd",
      type: "date",
      label: "Заплановане завершення повноважень",
    },

    {
      name: "actingStatus",
      type: "checkbox",
      defaultValue: false,
      label: "Тимчасове виконання обов'язків",
    },

    {
      name: "appointmentDocument",
      type: "upload",
      relationTo: "media",
      label: "Документ про обрання або призначення",
    },

    // HISTORICAL SUCCESSION

    {
      name: "predecessor",
      type: "relationship",
      relationTo: "leadership",
      label: "Попередній посадовець",
    },

    {
      name: "successor",
      type: "relationship",
      relationTo: "leadership",
      label: "Наступник",
    },

    {
      name: "terminationDate",
      type: "date",
      label: "Дата припинення повноважень",
    },

    {
      name: "terminationDocument",
      type: "upload",
      relationTo: "media",
      label: "Документ про припинення повноважень",
    },

    {
      name: "terminationReason",
      type: "textarea",
      label: "Підстава припинення повноважень",
    },

    // APPOINTMENT STATUS

    {
      name: "appointmentStatus",
      type: "select",
      defaultValue: "planned",
      label: "Стан призначення",
      options: [
        {
          label: "Заплановано",
          value: "planned",
        },
        {
          label: "Чинне",
          value: "active",
        },
        {
          label: "Строк завершено",
          value: "completed",
        },
        {
          label: "Припинено достроково",
          value: "terminated_early",
        },
        {
          label: "Призупинено",
          value: "suspended",
        },
        {
          label: "Скасовано",
          value: "cancelled",
        },
      ],
    },

    // PUBLIC CONTACT INFORMATION

    {
      name: "publicEmail",
      type: "email",
      label: "Публічна електронна адреса",
    },

    {
      name: "publicPhone",
      type: "text",
      label: "Публічний телефон",
    },

    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      label: "Порядок відображення",
    },

    // PUBLICATION

    {
      name: "status",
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
