"use client";

/**
 * Switches between the recruiter view (default) and the full portfolio.
 * The head script in layout.tsx sets <html data-view> before paint; this just
 * flips it, remembers the choice, and keeps the URL shareable (?view=full).
 * The label comes from CSS, so server and client render the same markup.
 */
export function ViewToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-view") === "full" ? "simple" : "full";
    root.setAttribute("data-view", next);
    try {
      localStorage.setItem("view", next);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
    const url = new URL(window.location.href);
    if (next === "full") url.searchParams.set("view", "full");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0 });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn whitespace-nowrap rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-mut hover:border-accent hover:text-accent ${className}`}
    >
      <span className="simple-only">Full view</span>
      <span className="full-only">Recruiter view</span>
    </button>
  );
}
