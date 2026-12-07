import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf">
      <h1>This page doesn't exist.</h1>
      <p><Link href="/">Go to the homepage</Link></p>
    </main>
  );
}
