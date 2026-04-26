import { createHash } from "crypto";

const API_VERSION = "v21.0";

function hash(value: string | undefined | null): string | undefined {
  if (!value || !value.trim()) return undefined;
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function stripPhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

interface UserFields {
  email: string;
  phone: string;
  firstName: string;
  lastName?: string;
}

export async function sendServerEvent(
  eventName: string,
  userData: Partial<UserFields>,
  sourceUrl?: string,
  eventId?: string,
  extra?: Record<string, unknown>
): Promise<void> {
  const pixelId = process.env.META_PIXEL_ID;
  const token = process.env.META_CONVERSIONS_API_TOKEN;

  if (!pixelId || !token) {
    console.warn(`[CAPI] Skipping "${eventName}" — credentials not set`);
    return;
  }

  try {
    const eid = eventId ?? crypto.randomUUID();

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eid,
          action_source: "website",
          ...(sourceUrl && { event_source_url: sourceUrl }),
          user_data: {
            ...(userData.email && { em: [hash(userData.email)] }),
            ...(userData.phone && { ph: [hash(stripPhone(userData.phone))] }),
            ...(userData.firstName && { fn: [hash(userData.firstName)] }),
            ...(userData.lastName && { ln: [hash(userData.lastName)] }),
          },
          ...(extra && { custom_data: extra }),
        },
      ],
    };

    const res = await fetch(
      `https://graph.facebook.com/${API_VERSION}/${pixelId}/events?access_token=${token}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      console.error(`[CAPI] "${eventName}" failed (${res.status}):`, await res.text());
      return;
    }

    console.log(`[CAPI] "${eventName}" sent (event_id: ${eid})`);
  } catch (err) {
    console.error(`[CAPI] "${eventName}" error:`, err);
  }
}
