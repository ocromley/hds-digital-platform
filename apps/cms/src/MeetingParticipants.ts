
import type { CollectionConfig } from "payload";

export const MeetingParticipants: CollectionConfig = {
  slug: "meeting-participants",

  admin: {
    useAsTitle: "id",
    defaultColumns: [
      "meeting",
      "person",
      "participationBasis",
      "attendanceStatus",
      "votingRight",
    ],
    group: "Управління",
    description:
      "Персоніфікований облік учасників засідань керівних органів ХДС.",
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
      name: "meeting",
      type: "relationship",
      relationTo: "meetings",
      required: true,
      label: "Засідання",
    },
    {
      name: "person",
      type: "relationship",
      relationTo: "members",
      required: true,
      label: "Учасник",
    },
    {
      name: "participationBasis",
      type: "select",
      required: true,
      label: "Підстава участі",
      options: [
        { label: "Членство в керівному органі", value: "body_membership" },
        { label: "Делегування", value: "delegation" },
        { label: "Виконання посадових повноважень", value: "ex_officio" },
        { label: "Запрошення", value: "invitation" },
        { label: "Інша підстава", value: "other" },
      ],
    },
    {
      name: "bodyMembership",
      type: "relationship",
      relationTo: "body-memberships",
      label: "Членство в керівному органі",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.participationBasis === "body_membership",
      },
    },
    {
      name: "representedOrganization",
      type: "relationship",
      relationTo: "party-organizations",
      label: "Організація, яку представляє учасник",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.participationBasis === "delegation",
      },
    },
    {
      name: "qualifyingPosition",
      type: "relationship",
      relationTo: "leadership",
      label: "Посада, що надає право участі",
      admin: {
        condition: (_, siblingData) =>
          siblingData?.participationBasis === "ex_officio",
      },
    },
    {
      name: "participationRole",
      type: "select",
      required: true,
      defaultValue: "regular",
      label: "Статус учасника",
      options: [
        { label: "Основний учасник", value: "regular" },
        { label: "Резервний делегат", value: "reserve_delegate" },
        { label: "Запрошений", value: "guest" },
        { label: "Доповідач", value: "rapporteur" },
        { label: "Секретар засідання", value: "secretary" },
        { label: "Спостерігач", value: "observer" },
      ],
    },
    {
      name: "votingRight",
      type: "checkbox",
      defaultValue: false,
      label: "Має право голосу",
    },
    {
      name: "votingRightBasis",
      type: "select",
      label: "Підстава права голосу",
      options: [
        { label: "Членство в органі", value: "body_membership" },
        { label: "Статутні повноваження", value: "statutory_authority" },
        { label: "Належне делегування", value: "delegation" },
        { label: "Інше", value: "other" },
      ],
      admin: {
        condition: (_, siblingData) =>
          siblingData?.votingRight === true,
      },
    },
    {
      name: "attendanceStatus",
      type: "select",
      required: true,
      defaultValue: "not_registered",
      label: "Статус присутності",
      options: [
        { label: "Не зареєстрований", value: "not_registered" },
        { label: "Присутній", value: "present" },
        { label: "Відсутній", value: "absent" },
        { label: "Вибув під час засідання", value: "left_early" },
        { label: "Брав участь дистанційно", value: "remote" },
        { label: "Участь припинено", value: "withdrawn" },
      ],
    },
    {
      name: "registrationTime",
      type: "date",
      label: "Час реєстрації",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
    {
      name: "departureTime",
      type: "date",
      label: "Час вибуття",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
        },
      },
    },
    {
      name: "participationNotes",
      type: "textarea",
      label: "Примітки щодо участі",
    },
    {
      name: "supportingDocument",
      type: "upload",
      relationTo: "media",
      label: "Документальна підстава участі",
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
