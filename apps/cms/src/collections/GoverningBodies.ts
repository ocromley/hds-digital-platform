
import type { CollectionConfig } from "payload";

export const GoverningBodies: CollectionConfig = {
  slug: "governing-bodies",

  admin: {
    useAsTitle: "name",
    defaultColumns: [
      "name",
      "bodyType",
      "organization",
      "status",
    ],
    group: "Party Structure",
    description:
      "Реєстр керівних органів і посад організаційної структури ХДС.",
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
      label: "Назва керівного органу або посади",
    },
    {
      name: "bodyType",
      type: "select",
      required: true,
      label: "Тип органу або посади",
      options: [
        { label: "Генеральна Асамблея", value: "general_assembly" },
        { label: "Президент", value: "president" },
        { label: "Віцепрезидент", value: "vice_president" },
        { label: "Генеральна колеґія", value: "general_collegium" },
        { label: "Сенат", value: "senate" },
        { label: "Сейм", value: "sejm" },
        { label: "Генеральна Скарбниця", value: "general_treasury" },
        { label: "Генеральний Скарбник", value: "general_treasurer" },
        { label: "Генеральний Секретаріят", value: "general_secretariat" },
        { label: "Генеральний Секретар", value: "general_secretary" },
        { label: "Омбудсман", value: "ombudsman" },
        { label: "Генеральна Інспекція", value: "general_inspection" },
        { label: "Інше", value: "other" },
      ],
    },
    {
      name: "curia",
      type: "select",
      label: "Курія",
      options: [
        { label: "Сенат", value: "senate" },
        { label: "Сейм", value: "sejm" },
        { label: "Не застосовується", value: "not_applicable" },
      ],
      admin: {
        description:
          "Заповнюйте для органів або посад, для яких належність до курії має значення.",
      },
    },
    {
      name: "organization",
      type: "relationship",
      relationTo: "party-organizations",
      required: true,
      label: "Партійна організація",
    },
    {
      name: "formationMethod",
      type: "select",
      label: "Спосіб формування",
      options: [
        { label: "Обрання", value: "election" },
        { label: "Призначення", value: "appointment" },
        { label: "За посадою", value: "ex_officio" },
        { label: "Рішенням уповноваженого органу", value: "decision" },
        { label: "Інше / потребує уточнення", value: "other" },
      ],
    },
    {
      name: "description",
      type: "textarea",
      label: "Компетенція та опис",
    },
    {
      name: "termStart",
      type: "date",
      label: "Початок повноважень",
    },
    {
      name: "termEnd",
      type: "date",
      label: "Заплановане завершення повноважень",
    },
    {
      name: "supportingDocument",
      type: "text",
      label: "Документальна підстава",
      admin: {
        description:
          "Назва, номер і дата протоколу, рішення, постанови або наказу. Файл документа в цьому полі не зберігається.",
      },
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
