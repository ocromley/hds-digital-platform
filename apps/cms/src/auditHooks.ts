
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from "payload";

type AuditAction = "create" | "update" | "delete";
type DataRecord = Record<string, unknown>;

const SENSITIVE_FIELDS = [
  "password",
  "token",
  "secret",
  "apikey",
  "authorization",
  "credentials",
  "privatekey",
  "accesskey",
  "birthdate",
  "email",
  "phone",
  "address",
  "biography",
  "passport",
  "taxnumber",
  "identificationnumber",
  "personaldata",
  "medicaldata",
  "firstname",
  "lastname",
  "middlename",
  "displayname",
  "fullname",
  "username",
];

const IGNORED_FIELDS = [
  "createdAt",
  "updatedAt",
  "deletedAt",
];

const MAX_STRING_LENGTH = 2000;
const MAX_DEPTH = 6;

function normalizeField(field: string): string {
  return field.toLowerCase().replace(/[-_\s]/g, "");
}

function isSensitiveField(field: string): boolean {
  const normalized = normalizeField(field);

  return SENSITIVE_FIELDS.some((sensitive) =>
    normalized.includes(normalizeField(sensitive))
  );
}

function sanitize(
  value: unknown,
  depth = 0,
  isRoot = false
): unknown {
  if (depth > MAX_DEPTH) {
    return "[Обмеження глибини даних]";
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "string") {
    return value.length > MAX_STRING_LENGTH
      ? "[Вміст приховано: перевищено допустиму довжину]"
      : value;
  }

  if (
    value === null ||
    value === undefined ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) =>
      sanitize(item, depth + 1)
    );
  }

  if (typeof value === "object") {
    const record = value as DataRecord;

    // Вкладений relationship-об'єкт не повинен
    // передавати до журналу персональні поля.
    // Зберігаємо лише ідентифікатор пов'язаного запису.
    if (
      !isRoot &&
      Object.prototype.hasOwnProperty.call(record, "id")
    ) {
      return {
        id: sanitize(record.id, depth + 1),
      };
    }

    const result: DataRecord = {};

    for (const [key, item] of Object.entries(record)) {
      if (
        isSensitiveField(key) ||
        IGNORED_FIELDS.includes(key)
      ) {
        continue;
      }

      result[key] = sanitize(item, depth + 1);
    }

    return result;
  }

  return String(value);
}

function getDocumentTitle(
  doc: DataRecord,
  collectionName: string
): string {
  const documentID = String(doc.id ?? "unknown");

  // Не записуємо персональні ідентифікатори
  // учасників та користувачів.
  if (
    collectionName === "members" ||
    collectionName === "users"
  ) {
    return `Запис (ID: ${documentID})`;
  }

  const possibleTitles = [
    "title",
    "name",
    "displayName",
    "eventTitle",
    "fullName",
  ];

  for (const field of possibleTitles) {
    const value = doc[field];

    if (
      typeof value === "string" &&
      value.trim() &&
      !isSensitiveField(field)
    ) {
      return value.slice(0, 200);
    }
  }

  return `Запис (ID: ${documentID})`;
}

function getChanges(
  previousDoc: DataRecord | undefined,
  currentDoc: DataRecord
): DataRecord {
  const changes: DataRecord = {};

  const allFields = new Set([
    ...Object.keys(previousDoc ?? {}),
    ...Object.keys(currentDoc),
  ]);

  for (const field of allFields) {
    if (
      IGNORED_FIELDS.includes(field) ||
      isSensitiveField(field)
    ) {
      continue;
    }

    const previousValue = previousDoc?.[field];
    const newValue = currentDoc[field];

    const previousSanitized = sanitize(previousValue);
    const newSanitized = sanitize(newValue);

    if (
      JSON.stringify(previousSanitized) ===
      JSON.stringify(newSanitized)
    ) {
      continue;
    }

    changes[field] = {
      previousValue: previousSanitized ?? null,
      newValue: newSanitized ?? null,
    };
  }

  return changes;
}

async function writeAuditEntry(args: {
  req: Parameters<CollectionAfterChangeHook>[0]["req"];
  action: AuditAction;
  collectionName: string;
  doc: DataRecord;
  previousDoc?: DataRecord;
}) {
  const {
    req,
    action,
    collectionName,
    doc,
    previousDoc,
  } = args;

  // Не журналюємо сам журнал аудиту.
  if (collectionName === "audit-log") {
    return;
  }

  const user = req.user as
    | {
        id?: string | number;
      }
    | null;

  const title = getDocumentTitle(doc, collectionName);

  // У поточній конфігурації Users використовується
  // числовий ID, що підтверджено payload-types.ts.
  const userID =
    typeof user?.id === "number"
      ? user.id
      : undefined;

  await req.payload.create({
    collection: "audit-log",
    overrideAccess: true,

    data: {
      eventTitle:
        `${action.toUpperCase()}: ${collectionName} — ${title}`,

      action,

      user: userID,

      actorName:
        userID !== undefined
          ? `Користувач (ID: ${userID})`
          : "System",

      collectionName,

      documentID: String(doc.id ?? ""),

      documentTitle: title,

      changes:
        action === "create"
          ? { created: sanitize(doc, 0, true) }
          : action === "delete"
            ? { deleted: sanitize(doc, 0, true) }
            : getChanges(previousDoc, doc),

      requestInfo: {
        userAgent:
          req.headers.get("user-agent")?.slice(0, 500) ||
          undefined,
      },

      eventStatus: "success",

      occurredAt: new Date().toISOString(),
    },
  });
}

export const auditAfterChange: CollectionAfterChangeHook =
  async ({
    doc,
    previousDoc,
    operation,
    collection,
    req,
  }) => {
    await writeAuditEntry({
      req,
      action:
        operation === "create"
          ? "create"
          : "update",
      collectionName: collection.slug,
      doc: doc as DataRecord,
      previousDoc: previousDoc as DataRecord,
    });

    return doc;
  };

export const auditAfterDelete: CollectionAfterDeleteHook =
  async ({ doc, collection, req }) => {
    await writeAuditEntry({
      req,
      action: "delete",
      collectionName: collection.slug,
      doc: doc as DataRecord,
    });

    return doc;
  };

function normalizeHooks<T>(
  hooks: T | T[] | undefined
): T[] {
  if (!hooks) {
    return [];
  }

  return Array.isArray(hooks) ? hooks : [hooks];
}

export function withAuditHooks(
  collection: CollectionConfig
): CollectionConfig {
  // Журнал аудиту не повинен журналювати сам себе.
  if (collection.slug === "audit-log") {
    return collection;
  }

  const existingHooks = collection.hooks ?? {};

  return {
    ...collection,

    hooks: {
      ...existingHooks,

      afterChange: [
        ...normalizeHooks(existingHooks.afterChange),
        auditAfterChange,
      ],

      afterDelete: [
        ...normalizeHooks(existingHooks.afterDelete),
        auditAfterDelete,
      ],
    },
  };
}
