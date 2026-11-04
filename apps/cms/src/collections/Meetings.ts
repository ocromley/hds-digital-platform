
import type { CollectionConfig } from "payload";

export const Meetings: CollectionConfig = {
  slug: "meetings",

  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "governingBody",
      "meetingType",
      "meetingDate",
      "meetingStatus",
    ],
    group: "Управління",
    description:
      "Облік засідань керівних органів Християнсько-Демократичного Союзу.",
  },

  access: {
    read: ({ req }) => {
      if (req.user) return true;

      return {
        publicationStatus: {
          equals: "published",
        },
      };
    },

    create: ({ req }) =>
      Boolean(
        req.user &&
          ["admin", "editor"].includes(
            (req.user as { role?: string }).role || ""
          )
      ),

    update: ({ req }) =>
      Boolean(
        req.user &&
          ["admin", "editor"].includes(
            (req.user as { role?: string }).role || ""
          )
      ),

    delete: ({ req }) =>
      Boolean(
        req.user &&
          (req.user as { role?: string }).role === "admin"
      ),
  },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Назва засідання",
    },
    {
      name: "meetingNumber",
      type: "text",
      label: "Номер засідання",
      admin: {
        description:
          "Офіційний порядковий номер або реєстраційний індекс засідання.",
      },
    },
    {
      name: "governingBody",
      type: "relationship",
      relationTo: "governing-bodies",
      required: true,
      label: "Керівний орган",
    },
    {
      name: "meetingType",
      type: "select",
      required: true,
      label: "Тип засідання",
      options: [
        { label: "Чергове", value: "regular" },
        { label: "Позачергове", value: "extraordinary" },
        { label: "Установче", value: "constituent" },
        { label: "Звітне", value: "reporting" },
        { label: "Виборче", value: "electoral" },
        { label: "Спільне", value: "joint" },
        { label: "Інше", value: "other" },
      ],
    },
    {
      name: "meetingDate",
      type: "date",
      required: true,
      label: "Дата і час проведення",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
    {
      name: "endDate",
      type: "date",
      label: "Дата і час завершення",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
    {
      name: "meetingFormat",
      type: "select",
      required: true,
      label: "Формат проведення",
      options: [
        { label: "Очне", value: "in_person" },
        { label: "Дистанційне", value: "remote" },
        { label: "Змішане", value: "hybrid" },
      ],
    },
    {
      name: "location",
      type: "text",
      label: "Місце проведення",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.meetingFormat === "in_person" ||
          siblingData?.meetingFormat === "hybrid",
      },
    },
    {
      name: "remotePlatform",
      type: "text",
      label: "Платформа дистанційного зв'язку",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.meetingFormat === "remote" ||
          siblingData?.meetingFormat === "hybrid",
      },
    },
    {
      name: "convener",
      type: "relationship",
      relationTo: "members",
      label: "Особа, яка скликає засідання",
    },
    {
      name: "chairperson",
      type: "relationship",
      relationTo: "members",
      label: "Головуючий на засіданні",
    },
    {
      name: "convocationDate",
      type: "date",
      label: "Дата скликання",
    },
    {
      name: "notificationDate",
      type: "date",
      label: "Дата повідомлення учасників",
    },
    {
      name: "agenda",
      type: "array",
      label: "Порядок денний",
      fields: [
        {
          name: "itemNumber",
          type: "number",
          required: true,
          label: "Номер питання",
          min: 1,
        },
        {
          name: "itemTitle",
          type: "text",
          required: true,
          label: "Назва питання",
        },
        {
          name: "itemDescription",
          type: "textarea",
          label: "Опис питання",
        },
        {
          name: "rapporteur",
          type: "relationship",
          relationTo: "members",
          label: "Доповідач",
        },
      ],
    },
    {
      name: "quorum",
      type: "group",
      label: "Відомості про кворум",
      fields: [
        {
          name: "requiredParticipants",
          type: "number",
          label: "Необхідна кількість учасників",
          min: 0,
        },
        {
          name: "registeredParticipants",
          type: "number",
          label: "Кількість зареєстрованих учасників",
          min: 0,
        },
        {
          name: "quorumConfirmed",
          type: "checkbox",
          defaultValue: false,
          label: "Наявність кворуму підтверджено",
        },
        {
          name: "quorumNotes",
          type: "textarea",
          label: "Примітки щодо кворуму",
        },
      ],
    },
    {
      name: "minutes",
      type: "upload",
      relationTo: "media",
      label: "Протокол засідання",
    },
    {
      name: "supportingDocuments",
      type: "array",
      label: "Супровідні документи",
      fields: [
        {
          name: "document",
          type: "upload",
          relationTo: "media",
          required: true,
          label: "Документ",
        },
        {
          name: "description",
          type: "text",
          label: "Опис документа",
        },
      ],
    },
    {
      name: "meetingStatus",
      type: "select",
      required: true,
      defaultValue: "planned",
      label: "Статус засідання",
      options: [
        { label: "Заплановане", value: "planned" },
        { label: "Скликане", value: "convened" },
        { label: "Проводиться", value: "in_progress" },
        { label: "Проведене", value: "completed" },
        { label: "Перенесене", value: "postponed" },
        { label: "Скасоване", value: "cancelled" },
      ],
    },
    {
      name: "meetingSummary",
      type: "textarea",
      label: "Підсумки засідання",
    },
    {
      name: "resultingDecisions",
      type: "relationship",
      relationTo: "governance-decisions",
      hasMany: true,
      label: "Ухвалені рішення",
    },
    {
      name: "additionalNotes",
      type: "textarea",
      label: "Додаткові примітки",
    },
    {
      name: "publicationStatus",
      type: "select",
      required: true,
      defaultValue: "draft",
      label: "Статус публікації",
      options: [
        { label: "Чернетка", value: "draft" },
        { label: "Опубліковано", value: "published" },
      ],
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      label: "Порядок сортування",
    },
  ],
};
