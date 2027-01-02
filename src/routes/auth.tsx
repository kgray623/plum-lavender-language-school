import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { StudentAuth } from "@/components/site/StudentAuth";
import { useStudentSession } from "@/components/site/StudentSession";
import { SiteLayout } from "@/components/site/SiteLayout";
import { btn } from "@/components/site/parts";
import { paymentCopy as copy } from "@/lib/content";
export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false }, head: () => ({ meta: [{ title: "Student sign in — US English Teachers" }, { name: "description", content: copy.authIntro }, { property: "og:title", content: "Student account — US English Teachers" }, { property: "og:description", content: copy.authIntro }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }), component: Page });
function Page() {
  const { signedIn } = useStudentSession(); const navigate = useNavigate();
  return <SiteLayout><section className="mx-auto w-full max-w-lg px-5 py-12">{signedIn ? <div className="space-y-5"><h1 className="text-4xl">{copy.authTitle}</h1><Link to="/dashboard" className={btn.primary}>{copy.dashboardTitle}</Link><Link to="/enroll" className={btn.outline}>{copy.buyMore}</Link></div> : <StudentAuth onSuccess={() => void navigate({ to: "/dashboard" })}/>}</section></SiteLayout>;
}