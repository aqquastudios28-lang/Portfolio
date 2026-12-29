import { Florence } from "@/components/pixel/Florence";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Plate } from "@/components/work/Plate";
import { Shot } from "@/components/work/Shot";
import { featuredCodeProjects } from "@/content/code-projects";
import { site } from "@/content/site";

/**
 * Opens on the statement over Florence at dusk, where the work is made.
 * The lead project follows, uncropped, with one quiet caption row.
 */
export function Hero() {
  const lead =
    featuredCodeProjects.find((project) => project.slug === "yappuccino") ??
    featuredCodeProjects[0];

  return (
    <section className="pb-16 sm:pb-24">
      <div className="relative isolate min-h-[56rem] sm:min-h-[47rem]">
        <Florence />
        <Container className="pt-14 sm:pt-20">
          <h1 className="t-display max-w-3xl text-paper">
            {site.headline.map((line, i) => (
              <span key={line} className="rise block" style={{ "--i": i } as React.CSSProperties}>
                {line}
              </span>
            ))}
          </h1>
          <p className="rise mt-9 max-w-lg text-lg leading-relaxed text-paper" style={{ "--i": 3 } as React.CSSProperties}>{site.intro}</p>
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
        </Container>
      </div>

      <Container className="mt-10">
        <dl className="grid gap-6 sm:grid-cols-3">
          {site.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="annot">{fact.label}</dt>
              <dd className="stat__value mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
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
