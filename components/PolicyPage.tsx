import Link from "next/link";
import type { ReactNode } from "react";

export default function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen pt-6 pb-16">
      <div className="max-w-3xl mx-auto px-4 text-dark-slatgray">
        <Link href="/" className="text-sm underline">
          ← Back to Vaandu Books
        </Link>
        <h1 className="mt-4 text-center text-3xl sm:text-5xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
          {title}
        </h1>
        <div className="mt-6 space-y-4 text-sm md:text-base leading-relaxed">{children}</div>
        <p className="mt-8 text-xs">Last updated: 15 December 2026</p>
      </div>
    </main>
  );
}