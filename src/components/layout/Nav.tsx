"use client";

import { Icon } from "@/components/ui/Icon";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Drip } from "@/components/season/Spooky";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/design", label: "Design" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/**
 * A masthead rule, not a floating pill. It stays flush to the top and to the
 * page rails at every scroll position — the previous version morphed between
 * two different shapes on scroll, which meant the page never settled.
 */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-ink">
      <div aria-hidden className="ribbon" />
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[78rem] items-center justify-between px-5 py-3.5 sm:px-8"
      >
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/media/logo.png"
            alt={site.name}
            width={140}
            height={36}
            priority
            className="h-7 w-auto object-contain"
          />
          <span className="annot hidden sm:block">{site.role}</span>
        </Link>

        <div className="hidden items-center md:flex">
          <ul className="flex items-center gap-7">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "annot relative py-1 transition-colors hover:text-paper",
                    isActive(item.href) && "text-paper",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 h-1 w-full bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-soft border border-rule text-paper transition-colors hover:border-paper-3 md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-rule bg-ink md:hidden"
          >
            {/* Scrolls on short screens: the page behind is locked. */}
            <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain">
            <ul className="px-5 py-2 sm:px-8">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-baseline justify-between border-b border-rule-soft py-4",
                      isActive(item.href) ? "text-accent" : "text-paper",
                    )}
                  >
                    <span className="t-h3">{item.label}</span>
                    <span aria-hidden className="annot">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pb-5 sm:px-8">
              <a href={`mailto:${site.email}`} className="annot">
                {site.email}
              </a>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-hidden className="scroll-progress" />
      <Drip />
    </header>
  );
}
