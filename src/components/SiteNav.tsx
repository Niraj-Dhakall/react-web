"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { ViewToggle } from "@/components/ViewToggle";
import { ViewHint } from "@/components/ViewHint";

const simpleLinks = [
  { label: "work", href: "/#work" },
  { label: "contact", href: "/#contact" },
];

const fullLinks = [
  { label: "experience", href: "/#experience" },
  { label: "projects", href: "/#projects" },
  { label: "research agent", href: "/projects/research-agent" },
  { label: "skills", href: "/#skills" },
  { label: "contact", href: "/#contact" },
];

function LinkSet({
  className,
  linkClassName,
  onNavigate,
}: {
  className: string;
  linkClassName: string;
  onNavigate?: () => void;
}) {
  const render = (links: typeof fullLinks) =>
    links.map((l) => (
      <Link key={l.href} href={l.href} className={linkClassName} onClick={onNavigate}>
        {l.label}
      </Link>
    ));
  return (
    <>
      <div className={`simple-only ${className}`}>{render(simpleLinks)}</div>
      <div className={`full-only ${className}`}>{render(fullLinks)}</div>
    </>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="relative w-full max-w-4xl"
      >
        <div
          className={`flex items-center justify-between gap-2 rounded-full border py-2 pl-5 pr-2 backdrop-blur-md transition-colors duration-300 sm:gap-4 ${
            scrolled || open
              ? "border-line bg-ink/75"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/#top"
            className="font-mono text-sm font-medium tracking-tight text-fg transition-colors duration-200 hover:text-accent"
          >
            nirajd<span className="text-accent">.dev</span>
          </Link>

          <LinkSet
            className="hidden items-center gap-5 whitespace-nowrap lg:flex"
            linkClassName="link-sweep font-mono text-xs tracking-wide text-mut transition-colors duration-200 hover:text-fg"
          />

          <div className="flex items-center gap-2">
            <ViewToggle />
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn rounded-full bg-accent px-4 py-1.5 font-mono text-xs font-medium text-ink hover:bg-accent-soft"
            >
              resume
            </a>
            <button
              type="button"
              className="btn flex h-8 w-8 items-center justify-center rounded-full border border-line text-mut hover:text-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                {open ? (
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" />
                ) : (
                  <path d="M1 4h12M1 10h12" stroke="currentColor" strokeWidth="1.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <ViewHint hidden={open} />

        {open && (
          <div
            id="mobile-menu"
            className="mt-2 rounded-2xl border border-line bg-ink/95 p-2 backdrop-blur-md lg:hidden"
          >
            <LinkSet
              className="flex flex-col"
              linkClassName="rounded-lg px-4 py-3 font-mono text-sm text-mut hover:text-fg"
              onNavigate={() => setOpen(false)}
            />
          </div>
        )}
      </nav>
    </header>
  );
}
