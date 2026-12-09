
import type { CollectionConfig } from "payload";

export const Votes: CollectionConfig = {
  slug: "votes",

  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "meeting",
      "votingMethod",
      "voteDate",
      "votingResult",
    ],
    group: "Управління",
    description:
      "Облік результатів голосувань керівних органів Християнсько-Демократичного Союзу.",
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
      label: "Назва голосування",
    },
    {
      name: "voteNumber",
      type: "text",
      label: "Номер голосування",
    },
    {
      name: "meeting",
      type: "relationship",
      relationTo: "meetings",
      required: true,
      label: "Засідання",
    },
    {
      name: "decision",
      type: "relationship",
      relationTo: "governance-decisions",
      label: "Рішення, щодо якого проводиться голосування",
    },
    {
      name: "agendaItem",
      type: "text",
      label: "Питання порядку денного",
    },
    {
      name: "votingMethod",
      type: "select",
      required: true,
      label: "Спосіб голосування",
      options: [
        { label: "Відкрите", value: "open" },
        { label: "Поіменне", value: "roll_call" },
        { label: "Таємне", value: "secret" },
        { label: "Електронне", value: "electronic" },
      ],
    },
    {
      name: "voteDate",
      type: "date",
      label: "Дата і час голосування",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
    {
      name: "eligibleVoters",
      type: "number",
      required: true,
      min: 0,
      label: "Кількість осіб, які мають право голосу",
    },
    {
      name: "registeredVoters",
      type: "number",
      required: true,
      min: 0,
      label: "Кількість зареєстрованих учасників",
    },
    {
      name: "votesCast",
      type: "number",
      required: true,
      min: 0,
      label: "Загальна кількість поданих голосів",
    },
    {
      name: "votesFor",
      type: "number",
      required: true,
      min: 0,
      label: "Голоси «За»",
    },
    {
      name: "votesAgainst",
      type: "number",
      required: true,
      min: 0,
      label: "Голоси «Проти»",
    },
    {
      name: "votesAbstained",
      type: "number",
      required: true,
      min: 0,
      label: "Голоси «Утрималися»",
    },
    {
      name: "invalidBallots",
      type: "number",
      defaultValue: 0,
      min: 0,
      label: "Недійсні бюлетені",
    },
    {
      name: "thresholdType",
      type: "select",
      label: "Поріг ухвалення рішення",
      options: [
        { label: "Проста більшість", value: "simple_majority" },
        { label: "Абсолютна більшість", value: "absolute_majority" },
        { label: "Кваліфікована більшість", value: "qualified_majority" },
        { label: "Одностайність", value: "unanimity" },
        { label: "Інший порядок", value: "other" },
      ],
    },
    {
      name: "requiredPercentage",
      type: "number",
      min: 0,
      max: 100,
      label: "Необхідний відсоток голосів",
      admin: {
        description:
          "Вноситься відповідно до Статуту або іншого документа, що регулює голосування.",
      },
    },
    {
      name: "votingResult",
      type: "select",
      required: true,
      label: "Результат голосування",
      options: [
        { label: "Ухвалено", value: "approved" },
        { label: "Не ухвалено", value: "rejected" },
        { label: "Відкладено", value: "deferred" },
        { label: "Скасовано", value: "cancelled" },
        { label: "Не визначено", value: "undetermined" },
      ],
    },
    {
      name: "resultNotes",
      type: "textarea",
      label: "Пояснення результату",
    },
    {
      name: "secretBallot",
      type: "group",
      label: "Відомості про таємне голосування",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.votingMethod === "secret",
      },
      fields: [
        {
          name: "ballotCount",
          type: "number",
          min: 0,
          label: "Кількість виданих бюлетенів",
        },
        {
          name: "returnedBallots",
          type: "number",
          min: 0,
          label: "Кількість повернених бюлетенів",
        },
        {
          name: "countingCommission",
          type: "textarea",
          label: "Склад лічильної комісії",
        },
        {
          name: "countingProtocol",
          type: "upload",
          relationTo: "media",
          label: "Протокол лічильної комісії",
        },
      ],
    },
    {
      name: "supportingDocument",
      type: "upload",
      relationTo: "media",
      label: "Протокол або документ про результати голосування",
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
