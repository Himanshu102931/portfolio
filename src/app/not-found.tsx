import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pb-20 pt-24">
      <p className="eyebrow">404</p>
      <h1 className="editorial-title mt-3 text-5xl">That page does not exist</h1>
      <p className="mt-7">
        <Link href="/" className="button-primary">
          Back to the homepage
        </Link>
      </p>
    </div>
  );
}
