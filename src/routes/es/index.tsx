import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import teenImg from "@/assets/lesson-teen.jpg";
import childImg from "@/assets/lesson-child.jpg";
import { Em, Heading, Levels, PageHero, Pillars, PlanGrid, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { contact, signup, videos } from "@/lib/content";
import { contactoTexto, diferentes, niveles, paquetesNinos, pilares, politicaNinos, porQue, testimonios, testimoniosIntro } from "@/lib/content-es";

export const Route = createFileRoute("/es/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Clases de Inglés para niños y adolescentes — US English Teachers" },
      { name: "description", content: "Clases privadas 1 a 1 en línea para niños y adolescentes de 5 a 18 años con profesores de EE. UU." },
      { property: "og:title", content: "Clases de Inglés para niños y adolescentes — US English Teachers" },
      { property: "og:description", content: "Clases privadas 1 a 1 en línea para niños y adolescentes de 5 a 18 años con profesores de EE. UU." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout lang="es">
      <PageHero eyebrow="Clases Privadas 1 a 1 para niños y adolescentes" title={<>¡Nuestra pasión es <Em>enseñar Inglés!</Em></>} sub={porQue} image={teenImg} alt="Una estudiante adolescente leyendo en voz alta a su maestra durante una clase en línea">
        <a href={signup.ninos} target="_blank" rel="noreferrer" className={btn.primary}>
          ¡Registre a su hijo hoy!
        </a>
        <a href="#aprende-mas" className={btn.outline}>
          Aprende Más
        </a>
      </PageHero>

      <Section tone="soft">
        <Heading center eyebrow="¿Por qué registrarse hoy?">
          Clases privadas de <Em>Inglés</Em>
        </Heading>
        <div className="mt-10">
          <Levels items={niveles} ages="A partir de 5 a 18 años" />
        </div>
      </Section>

      <Section>
        <Pillars items={pilares} />
      </Section>

      <Section tone="soft" id="aprende-mas">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <img src={childImg} alt="Un niño saludando a su maestra durante una clase en línea" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <div>
            <Heading eyebrow="¡Aprende Inglés desde casa!" sub={diferentes.body}>
              ¿En qué somos <Em>diferentes?</Em>
            </Heading>
            <p className="mt-6 text-muted-foreground">Clases privadas de inglés 1 a 1 con un profesor de EE. UU.</p>
            <div className="mt-8 rounded-[1.75rem] bg-card p-7 shadow-soft">
              <h3 className="text-2xl">{diferentes.listoTitle}</h3>
              <p className="mt-2 text-muted-foreground">{diferentes.listoBody}</p>
              <p className="mt-4 font-display text-xl italic text-primary">{diferentes.oferta}</p>
              <a href={signup.ninos} target="_blank" rel="noreferrer" className={`${btn.primary} mt-5`}>
                ¡Regístrarse hoy!
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="testimonios">
        <Heading center eyebrow="Testimonios" sub={testimoniosIntro}>
          Reseñas de <Em>Padres</Em>
        </Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonios.map((q) => (
            <QuoteCard key={q.quote} q={q} />
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {videos.parentReviews.map((id, i) => (
            <YouTube key={id} id={id} title={`Reseña de padres ${i + 1}`} />
          ))}
        </div>
      </Section>

      <Section tone="soft" id="paquetes">
        <Heading center eyebrow="Regístrarse">
          Paquetes <Em>(USD)</Em>
        </Heading>
        <div className="mt-12">
          <PlanGrid plans={paquetesNinos} href={signup.ninos} cta="¡Registrarse!" />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">{politicaNinos}</p>
      </Section>

      <Section id="contacto">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <Heading eyebrow="Contáctenos" sub={contactoTexto}>
              Conozca la Maestra Jacquelyn de <Em>US English Teachers!</Em>
            </Heading>
            <a href={`mailto:${contact.email}`} className={`${btn.primary} mt-8`}>
              <Mail className="h-4 w-4" /> Envíanos un Email
            </a>
          </div>
          <YouTube id={videos.children} title="Conozca la Maestra Jacquelyn" />
        </div>
      </Section>
    </SiteLayout>
  );
}
