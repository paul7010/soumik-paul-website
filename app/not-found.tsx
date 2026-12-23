import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you requested does not exist or may have moved.</p>
        <p><Link className="text-link" href="/">Return to the homepage</Link></p>
      </div>
    </section>
  );
}
