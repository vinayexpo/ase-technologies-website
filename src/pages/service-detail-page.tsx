import { ArrowRightIcon } from "@/components/icons";
import { serviceDetails } from "@/content/service-details";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Container } from "@/components/ui/container";

export function ServiceDetailPage() {
  const serviceSlug = new URLSearchParams(window.location.search).get("service") ?? "";
  const service = serviceDetails[serviceSlug];

  return (
    <div className="min-h-screen bg-[#fffdfa] text-[#1c1917]">
      <SiteHeader ctaHref="/start-project.html" />
      {service ? (
        <main>
          <section className="border-b border-[#e8ddc8] bg-[linear-gradient(125deg,#fffaf1,#f7f3eb_75%,#f1ede5)] py-14 md:py-20">
            <Container>
              <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8a5b0c]">
                    {service.label}
                  </p>
                  <h1 className="mt-4 max-w-[15ch] font-display text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
                    {service.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-[#6b6157]">
                    {service.description}
                  </p>
                  <a
                    className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#f4bd4b] px-5 text-sm font-bold text-[#1c1917] transition hover:-translate-y-0.5 hover:bg-[#f8d06c]"
                    href="/start-project.html"
                  >
                    Discuss this service
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </a>
                </div>
                <aside className="rounded-2xl border border-[#e8ddc8] bg-white p-6 shadow-[0_16px_40px_-34px_rgba(70,43,17,0.35)] md:col-span-5 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8a5b0c]">
                    What this supports
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold leading-tight">
                    {service.focus}
                  </h2>
                  <ul className="mt-5 divide-y divide-[#eee8dc]">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="py-3 text-sm leading-6 text-[#51483f]">
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </Container>
          </section>

          <section className="py-14 md:py-20">
            <Container>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8a5b0c]">
                How we work
              </p>
              <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                A clear path from brief to better results.
              </h2>
              <ol className="mt-8 grid gap-4 md:grid-cols-3">
                {service.steps.map((step, index) => (
                  <li key={step.title} className="rounded-2xl border border-[#e8ddc8] bg-white p-5 md:p-6">
                    <span className="text-xs font-bold tracking-[0.12em] text-[#9a6410]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6b6157]">{step.description}</p>
                  </li>
                ))}
              </ol>
              <a
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#805b10] underline decoration-[#dfc47e] underline-offset-4 hover:text-[#1c1917]"
                href="/all-services.html"
              >
                Back to all services
              </a>
            </Container>
          </section>
        </main>
      ) : (
        <main className="py-20">
          <Container>
            <h1 className="font-display text-4xl font-semibold">Service details not found</h1>
            <p className="mt-4 text-[#6b6157]">Choose a service from the complete services list.</p>
            <a className="mt-6 inline-flex font-bold text-[#805b10] underline" href="/all-services.html">
              Browse all services
            </a>
          </Container>
        </main>
      )}
      <SiteFooter />
    </div>
  );
}
