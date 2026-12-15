import Link from "next/link";
import TrackOrder from "@/components/TrackOrder";

export const metadata = { title: "Track your order | Vaandu Books" };

export default function TrackPage() {
  return (
    <main className="min-h-screen pt-6">
      <div className="max-w-xl mx-auto px-4">
        <Link href="/" className="text-sm underline text-dark-slatgray">
          ← Back to Vaandu Books
        </Link>
      </div>
      <TrackOrder />
    </main>
  );
}