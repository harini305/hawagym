import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/logo.png" alt="Hawa Gym" />
      <h1>Page not found</h1>
      <p>Return home to explore Hawa Gym classes, memberships, and locations.</p>
      <Link className="button button-pink" href="/" prefetch={false}>Back to home</Link>
    </main>
  );
}
