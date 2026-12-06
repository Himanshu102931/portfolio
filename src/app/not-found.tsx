import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-read">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-2 font-serif text-4xl">That page does not exist</h1>
      <p className="mt-4 text-muted">
        <Link href="/" className="text-accent underline underline-offset-4">
          Back to the homepage
        </Link>
      </p>
    </div>
  );
}
