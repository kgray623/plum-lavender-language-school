import { createFileRoute } from "@tanstack/react-router";

import lessonVideo from "@/assets/adults-learning.mp4.asset.json";
import portraitVideo from "@/assets/adults-learning-portrait.mp4.asset.json";
import lessonPoster from "@/assets/adults-learning-poster.jpg.asset.json";
import { Em, Heading, HeroVideo, PlanGrid, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { contact, signup, videos } from "@/lib/content";
import { adultas } from "@/lib/content-es";

export const Route = createFileRoute("/es/adultas")({
  head: () => ({
    meta: [
      { title: "Clases de Inglés para Mujeres Adultas — US English Teachers" },
      { name: "description", content: "Clases privadas de inglés 1 a 1 en línea para mujeres adultas de todo el mundo." },
      { property: "og:title", content: "Clases de Inglés para Mujeres Adultas — US English Teachers" },
      { property: "og:description", content: "Clases privadas de inglés 1 a 1 en línea para mujeres adultas de todo el mundo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout lang="es" overlay>
      <HeroVideo src={lessonVideo.url} mobileSrc={portraitVideo.url} poster={lessonPoster.url} />

      <Section className="text-center">
        <Heading yellowAccent as="h1" center>
          {adultas.opening.passion} <Em>{adultas.opening.teaching}</Em>
        </Heading>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={signup.adultas} target="_blank" rel="noreferrer" className={btn.primary}>{adultas.opening.enroll}</a>
          <a href={`mailto:${contact.email}`} className={btn.sunshine}>{adultas.opening.contact}</a>
        </div>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{adultas.intro[1]}</p>
      </Section>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <Heading yellowAccent eyebrow="Personal Dedicado · Filosofía · Servicio Profesional">
              Clases privadas <Em>1 a 1</Em>
            </Heading>
            <p className="mt-5 text-lg font-medium">{adultas.intro[0]}</p>
            {adultas.pilares.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <div>
            <YouTube id={videos.adults} title="Conozca la Maestra Jacquelyn de US English Teachers" />
            <p className="mt-4 text-center font-display text-xl italic text-primary">Conozca la Maestra Jacquelyn de US English Teachers!</p>
          </div>
        </div>
      </Section>

      <Section tone="soft" id="paquetes">
        <Heading yellowAccent center eyebrow="Clases Privadas (USD)" sub="Ofrecemos clases privadas 1 a 1 a mujeres adultas de todo el mundo">
          Paquetes para <Em>adultas</Em>
        </Heading>
        <div className="mt-12">
          <PlanGrid yellowAccent plans={adultas.paquetes} href={signup.adultas} cta="¡Registrarse!" />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">{adultas.politica}</p>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <QuoteCard q={{ quote: adultas.testimonio }} />
          <div className="rounded-[1.75rem] border-t-4 border-sunshine bg-secondary p-8 shadow-soft">
            <p className="eyebrow inline-block rounded-full bg-sunshine px-4 py-2 text-sunshine-foreground">Descuento de grupo</p>
            {adultas.grupo.map((g) => (
              <p key={g} className="mt-3 text-lg leading-relaxed">
                {g}
              </p>
            ))}
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
