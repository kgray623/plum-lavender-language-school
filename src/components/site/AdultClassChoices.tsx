import { Link } from "@tanstack/react-router";

import { btn } from "@/components/site/parts";
import { adultsCopy, businessPageCopy, enrollCopy } from "@/lib/content";
import { adultas, businessPageCopyEs, inscribirseCopy } from "@/lib/content-es";

/** Separate adult options, each linking to its assigned enrollment table. */
export function AdultClassChoices({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  const copy = es ? inscribirseCopy : enrollCopy;
  const cta = es ? adultas.opening.enroll : adultsCopy.opening.enroll;
  const choices = es ? adultas.choices : adultsCopy.choices;
  const business = es ? businessPageCopyEs : businessPageCopy;

  return (
    <div className="mx-auto mt-10 max-w-4xl text-left">
      <h2 className="text-center text-3xl">{copy.chooseTitle}</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {(["regular-english", "business-english"] as const).map((plan) => {
          const choice = choices[plan];
          return (
            <div key={plan} className="flex flex-col rounded-[1.75rem] border border-border bg-card p-7 shadow-soft">
              <h3 className="text-2xl text-primary">{choice.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{choice.subtitle}</p>
              <Link
                to={es ? "/es/inscribirse" : "/enroll"}
                search={{ plan }}
                aria-label={`${cta}: ${choice.title}`}
                className={`${btn.sunshine} mt-6 self-start`}
              >
                {cta}
              </Link>
              {plan === "business-english" && <Link to={es ? "/es/ingles-de-negocios" : "/business-english"} className="mt-5 text-primary underline underline-offset-4">
                {business.explore}
              </Link>}
            </div>
          );
        })}
      </div>
    </div>
  );
}