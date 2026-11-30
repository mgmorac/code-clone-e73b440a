// CRM form-tracking helper for the Oráculo checkout. Fires an event to the
// platform's form-tracking endpoint after a successful payment so the buyer's
// name + email land in the CRM for marketing follow-up. Fire-and-forget —
// never blocks the purchase UX.

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";
const TRACKING_ID = "tk_1cc7d06fad9a4af0b7e4517b3eb07ab0";
const LOCATION_ID = "PX8oyHf7molrPEhz0JBv";
const PROJECT_ID = "1795995560295154502";
const FORM_ID = "oracle-checkout";
const FORM_NAME = "Compra del Oráculo";

export const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch(TRACKING_ENDPOINT, {
    method: "POST",
    headers: { version: "2021-07-28" },
    body,
  }).catch(() => {});
};

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

/** Split a full name into first/last for the CRM standard fields. */
function splitName(full: string): { firstName: string; lastName: string } {
  const parts = full.trim().split(/\s+/);
  const first = parts[0];
  if (parts.length <= 1) return { firstName: first ?? "", lastName: "" };
  return { firstName: first ?? "", lastName: parts.slice(1).join(" ") };
}

/** Fire the checkout form-tracking event with the buyer's data. */
export function trackCheckoutPurchase(input: { name?: string | undefined; email: string }) {
  const { firstName, lastName } = input.name
    ? splitName(input.name)
    : { firstName: "", lastName: "" };
  const formData: Record<string, unknown> = {
    email: input.email,
    ...(firstName ? { first_name: firstName } : {}),
    ...(lastName ? { last_name: lastName } : {}),
  };
  const formLabels: Record<string, string> = {
    email: "Email",
    ...(firstName ? { first_name: "Nombre" } : {}),
    ...(lastName ? { last_name: "Apellido" } : {}),
  };

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: FORM_ID,
    formData,
    formLabels,
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: FORM_NAME,
    },
  };

  postTrackingEvent(trackingPayload);
}
