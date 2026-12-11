import { Link } from "react-router-dom";
import { PROFILE } from "@/data/profile";
import PageMeta from "@/seo/PageMeta";

export default function NotFoundPage() {
  return (
    <main className="pf-404 bg-neutral-50">
      <PageMeta title={`Page not found | ${PROFILE.name}`} />
      <h1>Page not found</h1>
      <p className="fz-font-lg neutral-500 mb-0">This page doesn&apos;t exist, or it has moved.</p>
      <Link to="/" className="pf-cv-btn">Go to the homepage</Link>
    </main>
  );
}
