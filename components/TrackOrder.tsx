"use client";

import { useState } from "react";

type Activity = { date: string; activity: string; location: string };
type Result = {
  found: boolean;
  status?: string;
  courier?: string;
  etd?: string;
  trackUrl?: string;
  activities?: Activity[];
};

export default function TrackOrder() {
  const [awb, setAwb] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const track = async () => {
    const value = awb.trim();
    if (!/^[A-Za-z0-9]{6,30}$/.test(value)) {
      return setError("Please enter a valid tracking number");
    }
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/track?awb=${encodeURIComponent(value)}`);
      const data = await res.json();
      if (res.status === 404) setResult({ found: false });
      else if (!res.ok) setError(data.error || "Something went wrong");
      else setResult(data);
    } catch {
      setError("Please check your internet and try again");
    }
    setLoading(false);
  };

  return (
    <section className="w-full max-w-xl mx-auto px-4 my-10 text-dark-slatgray">
      <h1 className="text-center text-4xl sm:text-5xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
        Track your order
      </h1>
      <p className="mt-3 text-center text-sm md:text-base">
        Enter the tracking number we sent you on WhatsApp.
      </p>

      <div className="mt-5 flex gap-2">
        <input
          value={awb}
          onChange={(e) => setAwb(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && track()}
          placeholder="Tracking number"
          className="flex-1 min-w-0 rounded-full border-2 border-black px-4 py-2 text-sm outline-none focus:border-tomato"
        />
        <button
          onClick={track}
          disabled={loading}
          className="rounded-full border-2 border-black bg-tomato px-5 py-2 font-semibold text-white hover:brightness-110 transition disabled:opacity-60"
        >
          {loading ? "..." : "Track"}
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {result && !result.found && (
        <p className="mt-4 rounded-xl border-2 border-black bg-white p-4 text-sm">
          We could not find this tracking number yet. If your parcel was shipped
          just now, please try again in a few hours, or message us on WhatsApp.
        </p>
      )}

      {result?.found && (
        <div className="mt-5 rounded-2xl border-2 border-black bg-white p-4 shadow-[4px_4px_0_0_#000]">
          <p className="text-lg font-bold">{result.status}</p>
          {result.courier && <p className="text-sm">Courier: {result.courier}</p>}
          {result.etd && <p className="text-sm">Expected delivery: {result.etd}</p>}

          {result.activities && result.activities.length > 0 && (
            <ul className="mt-3 space-y-2 border-t-2 border-black pt-3 text-sm">
              {result.activities.map((a, i) => (
                <li key={i}>
                  <p className="font-semibold">{a.activity}</p>
                  <p className="text-xs">
                    {a.date}
                    {a.location ? ` · ${a.location}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}