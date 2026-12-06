"use client";

import { useEffect, useState } from "react";

const KEY = "view-hint-seen";

/**
 * One-time nudge under the nav: tells a first-time visitor the page is the
 * short recruiter view and that a full view exists. Never shown in the full
 * view, never shown again once dismissed or once the visitor switches views.
 */
export function ViewHint({ hidden = false }: { hidden?: boolean }) {
  const [show, setShow] = useState(false);

  function dismiss() {
    setShow(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {
      /* storage blocked: show it, it just won't be remembered */
    }
    if (seen || root.getAttribute("data-view") === "full") return;

    // Any view change means they found the switch on their own.
    const mo = new MutationObserver(() => dismiss());
    mo.observe(root, { attributes: true, attributeFilter: ["data-view"] });

    // Let the hero finish arriving before asking for attention.
    const t = window.setTimeout(() => setShow(true), 1500);

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);

    return () => {
      mo.disconnect();
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!show || hidden) return null;

  return (
    <div
      role="status"
      className="fade-in absolute right-0 top-full z-10 mt-3 flex w-[min(20rem,calc(100vw-2rem))] items-start gap-3 rounded-2xl border border-accent/40 bg-raised p-4 shadow-lg shadow-black/40"
    >
      <p className="text-sm leading-relaxed text-mut">
        <span className="text-fg">This is the short version.</span> Use{" "}
        <span className="whitespace-nowrap font-mono text-xs text-accent">Full view</span> up top
        for every role and project.
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="btn -mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-mut hover:text-fg"
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </div>
  );
}
