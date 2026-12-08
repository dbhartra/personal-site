import posthog from "posthog-js";

const OPT_OUT_KEY = "analytics_opt_out";

// Guard so initAnalytics() can safely be called multiple times without
// registering duplicate event listeners or re-initializing PostHog.
let initialized = false;

/**
 * Skips tracking for:
 *  1. Your own devices after visiting `?ignore_me=1` once (re-enable via `?ignore_me=0`).
 *     Regular visitors never trigger this, so they stay 100% cookieless/storage-free.
 *  2. Local dev (`localhost` / `127.0.0.1`), unless `?analytics_debug=1` is in the URL.
 */
function shouldSkipAnalytics(): boolean {
  const params = new URLSearchParams(window.location.search);

  try {
    if (params.get("ignore_me") === "1") {
      window.localStorage.setItem(OPT_OUT_KEY, "1");
    } else if (params.get("ignore_me") === "0") {
      window.localStorage.removeItem(OPT_OUT_KEY);
    }

    if (window.localStorage.getItem(OPT_OUT_KEY) === "1") {
      return true;
    }
  } catch {
    // Ignore storage errors in browsers with strict storage partitioning.
  }

  const isLocal =
    import.meta.env.DEV ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (isLocal && params.get("analytics_debug") !== "1") {
    return true;
  }

  return false;
}

export function initAnalytics(): void {
  if (initialized || shouldSkipAnalytics()) return;

  // Astro/Vite inlines PUBLIC_* env vars at build time so client JS can read them.
  // A PostHog `phc_` project key is write-only (ingest only), so it's safe in client code.
  const key = import.meta.env.PUBLIC_POSTHOG_KEY;
  const host = import.meta.env.PUBLIC_POSTHOG_HOST;

  if (!key || !host) {
    if (import.meta.env.DEV) {
      console.warn("[analytics] Missing PUBLIC_POSTHOG_KEY or PUBLIC_POSTHOG_HOST");
    }
    return;
  }

  posthog.init(key, {
    api_host: host,

    // Cookieless: keep session state in JS memory only (no cookies or localStorage),
    // so no cookie consent banner is required.
    persistence: "memory",

    // Don't create person profiles for anonymous visits (better privacy + free-tier usage).
    person_profiles: "identified_only",

    // Strict CSP compatibility: prevent PostHog from injecting external <script> tags
    // (like replay/survey bundles from us-assets.i.posthog.com), keeping `script-src 'self'`.
    disable_external_dependency_loading: true,
    disable_session_recording: true,
    disable_surveys: true,

    // Disable noisy generic click autocapture; we send explicit custom events below.
    autocapture: false,

    // Still let PostHog handle standard pageview (referrer, device, UTMs) and pageleave.
    capture_pageview: true,
    capture_pageleave: true,
  });

  initialized = true;

  trackSectionVisibility();
  trackScrollDepth();
  trackActiveTimeOnPage();
  trackOutboundLinks();
}

/**
 * Fires `section_viewed` once per section when at least 50% of any
 * `[data-track-section]` element becomes visible in the viewport.
 */
function trackSectionVisibility(): void {
  const sections = document.querySelectorAll<HTMLElement>("[data-track-section]");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  // IntersectionObserver runs off the main scroll loop (much cheaper than polling
  // getBoundingClientRect() on every scroll event).
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const el = entry.target as HTMLElement;
        // Reads `data-track-section="about"` as `el.dataset.trackSection`.
        const section = el.dataset.trackSection;
        if (section) {
          posthog.capture("section_viewed", { section });
        }

        // Stop observing after the first view so scrolling up/down doesn't double-count.
        observer.unobserve(el);
      }
    },
    { threshold: 0.15 } // Trigger once >= 50% of the section is visible.
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Fires `scroll_depth` once each time the reader crosses 25%, 50%, 75%, or 100%
 * of the document height.
 */
function trackScrollDepth(): void {
  const milestones = [25, 50, 75, 100];
  const reached = new Set<number>();

  // `ticking` ensures we run layout math at most once per browser animation frame (~60fps).
  let ticking = false;

  const checkScroll = () => {
    ticking = false;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight <= 0) return;

    // `scrollY + innerHeight` is the bottom edge of the user's current viewport.
    const percent = Math.min(
      100,
      Math.round(((window.scrollY + window.innerHeight) / docHeight) * 100)
    );

    for (const milestone of milestones) {
      if (percent >= milestone && !reached.has(milestone)) {
        reached.add(milestone);
        posthog.capture("scroll_depth", { depth_percent: milestone });
      }
    }

    // Clean up the scroll listener once the user has reached the bottom.
    if (reached.size === milestones.length) {
      window.removeEventListener("scroll", onScroll);
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(checkScroll);
    }
  };

  // `{ passive: true }` promises the browser we won't call preventDefault(),
  // allowing smooth, jank-free scrolling on mobile.
  window.addEventListener("scroll", onScroll, { passive: true });

  // Run once immediately so short pages still record initial viewport depth.
  checkScroll();
}

/**
 * Tracks active (visible) time spent on the page and reports `time_on_page`
 * whenever the tab is hidden or closed.
 */
function trackActiveTimeOnPage(): void {
  let visibleSince = document.visibilityState === "visible" ? Date.now() : null;
  let activeMs = 0;

  // Use `visibilitychange` instead of `unload`/`beforeunload` because mobile browsers
  // reliably fire `visibilitychange` when switching apps or closing tabs.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      // Pause the timer and add the visible interval to our total.
      if (visibleSince !== null) {
        activeMs += Date.now() - visibleSince;
        visibleSince = null;
      }

      const activeSeconds = Math.round(activeMs / 1000);
      if (activeSeconds > 0) {
        // `sendBeacon` queues the request with the browser so it still completes
        // even if the user immediately closes the tab.
        posthog.capture(
          "time_on_page",
          { active_seconds: activeSeconds },
          { transport: "sendBeacon" }
        );
      }
    } else if (document.visibilityState === "visible") {
      // Resume the timer when the user returns to this tab (background time isn't counted).
      visibleSince = Date.now();
    }
  });
}

/**
 * Captures clicks on external links (`outbound_link_clicked`) using event delegation.
 */
function trackOutboundLinks(): void {
  // One listener on `document` handles all current and future links automatically.
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    // `.closest("a[href]")` handles clicks on nested elements inside an <a> (e.g., <span>, <svg>).
    const link = target?.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;

    let url: URL;
    try {
      url = new URL(link.href);
    } catch {
      return;
    }

    // Only track external http(s) destinations (ignore internal links, mailto:, tel:, etc.).
    if (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.origin !== window.location.origin
    ) {
      posthog.capture(
        "outbound_link_clicked",
        {
          url: url.href,
          label: link.dataset.trackLink || link.textContent?.trim() || url.href,
        },
        // Use `sendBeacon` so same-tab navigation doesn't abort the request.
        { transport: "sendBeacon" }
      );
    }
  });
}
