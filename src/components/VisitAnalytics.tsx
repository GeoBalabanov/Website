"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics, plus per-company tracking links.
 *
 * Each application gets its own link, e.g. /for/build-in-amsterdam. next.config.ts
 * redirects that to /?ref=build-in-amsterdam, and here that first visit is reported as
 * the page "/for/build-in-amsterdam", so the Vercel dashboard shows which company
 * opened the portfolio. Every other page view is reported as it is.
 */

// Read once, as soon as this module loads: the slider rewrites the address bar
// (dropping the query) before Analytics sends its first page view.
let pendingCompany: string | null =
  typeof window === "undefined" ? null : toSlug(new URLSearchParams(window.location.search).get("ref"));

function toSlug(ref: string | null): string | null {
  if (!ref) return null;
  const slug = ref
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || null;
}

function tagCompanyVisit(event: BeforeSendEvent): BeforeSendEvent {
  if (event.type !== "pageview" || !pendingCompany) return event;
  const url = new URL(event.url);
  if (url.pathname !== "/") return event;
  const company = pendingCompany;
  pendingCompany = null; // only the landing view belongs to the company link
  return { ...event, url: `${url.origin}/for/${company}` };
}

export function VisitAnalytics() {
  return <Analytics beforeSend={tagCompanyVisit} />;
}
