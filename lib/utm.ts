// Consent-gated UTM parameter capture and page source attribution helper.
"use client";

export const CONSENT_STORAGE_KEY = "casa_luxe_tracking_consent";
const UTM_SESSION_KEY = "casa_luxe_utm";

export interface UtmAttribution {
  source: string;
  utm_source: string;
  utm_campaign: string;
  utm_content: string;
}

export function hasTrackingConsent(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
}

export function captureUtmIfConsented(): void {
  if (!hasTrackingConsent()) return;

  const params = new URLSearchParams(window.location.search);
  const utm_source = params.get("utm_source")?.slice(0, 100) ?? "";
  const utm_campaign = params.get("utm_campaign")?.slice(0, 100) ?? "";
  const utm_content = params.get("utm_content")?.slice(0, 100) ?? "";

  if (utm_source || utm_campaign || utm_content) {
    window.sessionStorage.setItem(
      UTM_SESSION_KEY,
      JSON.stringify({ utm_source, utm_campaign, utm_content })
    );
  }
}

export function clearUtmStorage(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(UTM_SESSION_KEY);
}

export function getLeadAttribution(): UtmAttribution {
  if (typeof window === "undefined") {
    return { source: "/", utm_source: "", utm_campaign: "", utm_content: "" };
  }

  const source = window.location.pathname || "/";
  if (!hasTrackingConsent()) {
    return { source, utm_source: "", utm_campaign: "", utm_content: "" };
  }

  captureUtmIfConsented();

  try {
    const raw = window.sessionStorage.getItem(UTM_SESSION_KEY);
    if (!raw) {
      return { source, utm_source: "", utm_campaign: "", utm_content: "" };
    }
    const parsed = JSON.parse(raw) as Partial<UtmAttribution>;
    return {
      source,
      utm_source: parsed.utm_source ?? "",
      utm_campaign: parsed.utm_campaign ?? "",
      utm_content: parsed.utm_content ?? "",
    };
  } catch {
    return { source, utm_source: "", utm_campaign: "", utm_content: "" };
  }
}
