import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="center-page">
      <section className="panel">
        <h1>404 — Page not found</h1>
        <p>The page you requested does not exist.</p>
        <Link to="/">Go to home</Link>
      </section>
    </main>
  );
}