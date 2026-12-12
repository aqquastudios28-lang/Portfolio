import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Plate } from "@/components/work/Plate";
import { Shot } from "@/components/work/Shot";
import { featuredCodeProjects } from "@/content/code-projects";
import { site } from "@/content/site";

/**
 * Opens on the statement, set in the serif at a readable size instead of
 * shouting it in condensed caps. The accent is reserved for things you can
 * press. Lead project arrives
 * uncropped, with one quiet caption row.
 */
export function Hero() {
  const lead =
    featuredCodeProjects.find((project) => project.slug === "yappuccino") ??
    featuredCodeProjects[0];

  return (
    <section className="relative isolate pt-10 pb-16 sm:pt-16 sm:pb-24">
      {/* Soft colour field. Radial gradients, so there is no blur filter to repaint. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] overflow-hidden">
        <div className="blob absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(123,151,255,0.22),transparent)]" />
        <div className="blob absolute top-20 right-[25%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(47,211,184,0.13),transparent)]" />
      </div>
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="annot annot-bright">
            {site.name} — {site.role}
          </span>
          <span className="annot">{site.location}</span>
        </div>

        <h1 className="t-display mt-12 max-w-5xl text-paper sm:mt-16">
          {site.headline.map((line, i) => (
            <span key={line} className="rise block" style={{ "--i": i } as React.CSSProperties}>
              {line}
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="rise t-lead max-w-xl" style={{ "--i": 3 } as React.CSSProperties}>{site.intro}</p>

            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
              <Link href="/work" className="btn">
                See the work
                <span aria-hidden><Icon name="arrow-right" /></span>
              </Link>
              <CopyButton
                text={site.email}
                label="Copy email"
              />
            </div>
          </div>

          <dl className="rise self-start lg:pt-1" style={{ "--i": 5 } as React.CSSProperties}>
            {site.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-6 border-b border-rule-soft py-3 first:pt-0 last:border-0"
              >
                <dt className="annot">{fact.label}</dt>
                <dd className="stat__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      {lead ? (
        <Container className="mt-16 sm:mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
            <span className="annot annot-bright">Featured</span>
            <span className="annot">{lead.status}</span>
          </div>

          <Link href={`/work/${lead.slug}`} className="group mt-8 block">
            {lead.cover ? (
              <Shot
                media={lead.cover}
                priority
                sizes="(max-width: 1280px) 100vw, 1248px"
              />
            ) : lead.plate ? (
              <Plate plate={lead.plate} />
            ) : null}

            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
              <div>
                <h2 className="t-h2 text-paper transition-colors group-hover:text-accent">
                  {lead.title}
                </h2>
                <p className="annot mt-2">
                  30 MB idle, against 724 MB for the Electron app. 0.22 s launch.
                </p>
              </div>
              <p className="t-body max-w-md flex-1 text-sm sm:text-right">
                {lead.summary}
              </p>
            </div>

            <span className="mt-6 inline-flex items-center gap-2 border-b border-rule pb-1 text-sm font-medium text-paper transition-colors group-hover:border-accent group-hover:text-accent">
              Read case study
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <Icon name="arrow-right" />
              </span>
            </span>
          </Link>
        </Container>
      ) : null}
    </section>
  );
}
