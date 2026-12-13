"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "The Issue" },
  { href: "/timeline", label: "The Forgotten Timeline" },
  { href: "/justice", label: "Justice Tracker" },
  { href: "/voices", label: "Voices We Must Remember" },
  { href: "/what-happened", label: "What Happened?" },
  { href: "/remember", label: "Why This Exists" },
];

const repoUrl = "https://github.com/CodeWithTeds/death-is-not-the-end";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-10 w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-6 md:h-11 md:px-10">
        <Link
          href="/"
          onClick={() => setOpenPath(null)}
          className="text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/80 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:hidden"
        >
          Death Is Not the End
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 text-[10px] font-medium uppercase tracking-[0.14em] lg:flex xl:gap-6 xl:tracking-[0.16em]"
        >
          {links.map((link) => {
            const active = isActive(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${
                  active ? "text-foreground" : "text-foreground/55"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/55 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:flex xl:tracking-[0.16em]"
        >
          GitHub
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            &#8599;
          </span>
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() =>
            setOpenPath((current) => (current === pathname ? null : pathname))
          }
          className="text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/55 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="menu-in border-t border-white/[0.06] lg:hidden"
        >
          <ul className="mx-auto w-full max-w-[1320px] px-5 py-3 sm:px-6">
            {links.map((link) => {
              const active = isActive(pathname, link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${
                      active ? "text-foreground" : "text-foreground/55"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 border-t border-white/[0.06] pt-2">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenPath(null)}
                className="group flex min-h-11 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/55 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                GitHub
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  &#8599;
                </span>
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
