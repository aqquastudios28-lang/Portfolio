import { Icon, linkIcon } from "@/components/ui/Icon";
import Link from "next/link";
import { Graveyard } from "@/components/season/Spooky";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

const PAGES = [
  { href: "/work", label: "Work" },
  { href: "/design", label: "Design" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-rule">
      <Graveyard />
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="annot block">Contact</span>
            <a
              href={`mailto:${site.email}`}
              className="link-rule mt-4 inline-block text-sm"
            >
              {site.email}
            </a>
          </div>

          <div>
            <span className="annot">Pages</span>
            <ul className="mt-4 space-y-2.5">
              {PAGES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper-2 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="annot">Elsewhere</span>
            <ul className="mt-4 space-y-2.5">
              {site.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-paper-2 transition-colors hover:text-paper"
                  >
                    <Icon name={linkIcon(link.label)} className="mr-2" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="annot">Legal</span>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper-2 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-rule-soft py-6">
          <p className="font-display text-lg text-paper">{site.name}</p>
          <p className="annot">
            {year} — software, interfaces and the occasional game system
          </p>
        </div>
      </Container>
    </footer>
  );
}
