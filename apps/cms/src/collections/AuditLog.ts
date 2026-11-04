
import type { CollectionConfig } from "payload";

export const AuditLog: CollectionConfig = {
  slug: "audit-log",

  admin: {
    useAsTitle: "eventTitle",
    defaultColumns: [
      "eventTitle",
      "action",
      "collectionName",
      "user",
      "occurredAt",
      "eventStatus",
    ],
    group: "Системне адміністрування",
    description:
      "Системний журнал аудиту адміністративних та організаційних дій ХДС.",
    hidden: ({ user }) =>
      (user as { role?: string } | null)?.role !== "admin",
  },

  access: {
    read: ({ req }) =>
      Boolean(
        req.user &&
          (req.user as { role?: string }).role === "admin"
      ),

    create: () => false,
    update: () => false,

    delete: () => false,
  },

  timestamps: true,

  fields: [
    {
      name: "eventTitle",
      type: "text",
      required: true,
      label: "Назва події",
    },
    {
      name: "action",
      type: "select",
      required: true,
      label: "Тип операції",
      options: [
        { label: "Створення", value: "create" },
        { label: "Редагування", value: "update" },
        { label: "Видалення", value: "delete" },
        { label: "Авторизація", value: "login" },
        { label: "Вихід із системи", value: "logout" },
        { label: "Системна дія", value: "system" },
        { label: "Інша дія", value: "other" },
      ],
    },
    {
      name: "user",
      type: "relationship",
      relationTo: "users",
      label: "Користувач, який здійснив дію",
    },
    {
      name: "actorName",
      type: "text",
      label: "Ім'я користувача на момент події",
    },
    {
      name: "collectionName",
      type: "text",
      required: true,
      label: "Назва колекції",
    },
    {
      name: "documentID",
      type: "text",
      label: "Ідентифікатор запису",
    },
    {
      name: "documentTitle",
      type: "text",
      label: "Назва об'єкта",
    },
    {
      name: "changes",
      type: "json",
      label: "Зміни даних",
      admin: {
        description:
          "Попередні та нові значення змінених полів. Не зберігайте паролі, токени та інші секрети.",
      },
    },
    {
      name: "requestInfo",
      type: "group",
      label: "Технічні відомості",
      fields: [
        {
          name: "ipAddress",
          type: "text",
          label: "IP-адреса",
        },
        {
          name: "userAgent",
          type: "text",
          label: "Браузер та клієнт",
        },
        {
          name: "requestID",
          type: "text",
          label: "Ідентифікатор запиту",
        },
      ],
    },
    {
      name: "eventStatus",
      type: "select",
      required: true,
      defaultValue: "success",
      label: "Результат операції",
      options: [
        { label: "Успішно", value: "success" },
        { label: "Помилка", value: "failure" },
        { label: "Відхилено", value: "denied" },
      ],
    },
    {
      name: "errorMessage",
      type: "textarea",
      label: "Опис помилки",
    },
    {
      name: "metadata",
      type: "json",
      label: "Додаткові технічні дані",
    },
    {
      name: "occurredAt",
      type: "date",
      required: true,
      label: "Дата і час події",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
  ],
};
