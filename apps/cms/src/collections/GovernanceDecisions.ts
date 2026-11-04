
import type { CollectionConfig } from "payload";

export const GovernanceDecisions: CollectionConfig = {
  slug: "governance-decisions",

  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "decisionNumber",
      "title",
      "decisionType",
      "decisionDate",
      "decisionStatus",
    ],
    group: "Governance",
    description:
      "Єдиний реєстр актів і рішень органів управління Християнсько-Демократичного Союзу.",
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
    // REGISTRATION

    {
      name: "decisionNumber",
      type: "text",
      required: true,
      label: "Реєстраційний номер",
    },

    {
      name: "title",
      type: "text",
      required: true,
      label: "Назва документа",
    },

    {
      name: "decisionType",
      type: "select",
      required: true,
      label: "Вид акта",
      options: [
        { label: "Ухвала", value: "resolution" },
        { label: "Постанова", value: "decree" },
        { label: "Декрет", value: "edict" },
        { label: "Директива", value: "directive" },
        { label: "Наказ", value: "order" },
        { label: "Розпорядження", value: "ordinance" },
        { label: "Рішення", value: "decision" },
        { label: "Протокол", value: "minutes" },
        { label: "Інший документ", value: "other" },
      ],
    },

    // ISSUING AUTHORITY

    {
      name: "issuingBody",
      type: "relationship",
      relationTo: "governing-bodies",
      label: "Орган, який ухвалив акт",
    },

    {
      name: "issuingPerson",
      type: "relationship",
      relationTo: "members",
      label: "Посадовець, який видав акт",
    },

    {
      name: "issuingPosition",
      type: "relationship",
      relationTo: "leadership",
      label: "Посада видавця",
    },

    // DATES

    {
      name: "decisionDate",
      type: "date",
      required: true,
      label: "Дата ухвалення",
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd.MM.yyyy",
        },
      },
    },

    {
      name: "effectiveDate",
      type: "date",
      label: "Дата набуття чинности",
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd.MM.yyyy",
        },
      },
    },

    // CONTENT

    {
      name: "subject",
      type: "text",
      label: "Предмет рішення",
    },

    {
      name: "summary",
      type: "textarea",
      label: "Короткий зміст",
    },

    // RELATED ENTITIES

    {
      name: "relatedPerson",
      type: "relationship",
      relationTo: "members",
      label: "Особа, якої стосується рішення",
    },

    {
      name: "relatedBody",
      type: "relationship",
      relationTo: "governing-bodies",
      label: "Орган, якого стосується рішення",
    },

    // DOCUMENT

    {
      name: "document",
      type: "upload",
      relationTo: "media",
      label: "Оригінал документа",
    },

    {
      name: "additionalNotes",
      type: "textarea",
      label: "Додаткові примітки",
    },

    // DOCUMENT STATUS

    {
      name: "decisionStatus",
      type: "select",
      required: true,
      defaultValue: "adopted",
      label: "Стан документа",
      options: [
        { label: "Проєкт", value: "draft" },
        { label: "Ухвалено", value: "adopted" },
        { label: "Чинний", value: "effective" },
        { label: "Строк дії завершено", value: "expired" },
        { label: "Скасовано", value: "repealed" },
        { label: "Замінено новим актом", value: "superseded" },
      ],
    },

    {
      name: "publicationStatus",
      type: "select",
      required: true,
      defaultValue: "draft",
      label: "Статус оприлюднення",
      options: [
        { label: "Чернетка", value: "draft" },
        { label: "Опубліковано", value: "published" },
      ],
    },
  ],
};
