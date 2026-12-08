import Link from "next/link";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-screen flex-col items-start justify-center py-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="h2">This page could not be found.</h1>
      <p className="lead">The page may have moved or the link may be wrong.</p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </main>
  );
}
