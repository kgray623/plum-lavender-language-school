import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AdultClassChoices } from "@/components/site/AdultClassChoices";
import { EnrollPage } from "@/components/site/EnrollPage";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, search, children, ...props }: { to: string; search?: { plan?: string }; children: ReactNode }) => (
    <a href={`${to}${search?.plan ? `?plan=${search.plan}` : ""}`} {...props}>{children}</a>
  ),
  useLocation: () => "",
}));
vi.mock("@/components/site/SiteLayout", () => ({
  SiteLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

afterEach(cleanup);

describe("separate class enrollment", () => {
  it.each(["en", "es"] as const)("gives each adult option its own assigned enrollment link in %s", (lang) => {
    render(<AdultClassChoices lang={lang} />);
    const links = screen.getAllByRole("link", { name: /Enroll today:|¡Registrarse!:/ });
    const path = lang === "es" ? "/es/inscribirse" : "/enroll";
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", `${path}?plan=regular-english`);
    expect(links[1]).toHaveAttribute("href", `${path}?plan=business-english`);
  });

  it.each(["en", "es"] as const)("shows only the shared English table for children and adults in %s", (lang) => {
    const { container } = render(<EnrollPage lang={lang} plan="regular-english" />);
    const tables = container.querySelectorAll("stripe-pricing-table");
    expect(tables).toHaveLength(1);
    expect(tables[0]).toHaveAttribute("pricing-table-id", "prctbl_1SMzgpKyhh1EIDAJ5uAeE8nQ");
    expect(screen.getByRole("heading", { name: lang === "es" ? "Clases de inglés" : "English Classes" })).toBeVisible();
    expect(screen.queryByRole("heading", { name: /French Classes|Clases de francés|Adult Business English Classes/ })).toBeNull();
  });
});
