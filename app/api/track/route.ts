import { NextResponse } from "next/server";

const BASE = "https://apiv2.shiprocket.in/v1/external";
let cached: { token: string; at: number } | null = null;

async function getToken(force = false) {
  if (!force && cached && Date.now() - cached.at < 24 * 60 * 60 * 1000) return cached.token;
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.token) throw new Error("Shiprocket login failed");
  cached = { token: data.token, at: Date.now() };
  return cached.token;
}

const fetchTracking = (awb: string, token: string) =>
  fetch(`${BASE}/courier/track/awb/${awb}`, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    cache: "no-store",
  });

export async function GET(req: Request) {
  const awb = new URL(req.url).searchParams.get("awb")?.trim() ?? "";
  if (!/^[A-Za-z0-9]{6,30}$/.test(awb)) {
    return NextResponse.json({ error: "Please enter a valid tracking number" }, { status: 400 });
  }

  try {
    let token = await getToken();
    let res = await fetchTracking(awb, token);
    if (res.status === 401) {
      token = await getToken(true); // token expired, log in again once
      res = await fetchTracking(awb, token);
    }
    const data = await res.json();
    const t = data?.tracking_data;

    if (!res.ok || !t || t.track_status === 0) {
      return NextResponse.json({ found: false }, { status: 404 });
    }

    const track = t.shipment_track?.[0];
    return NextResponse.json({
      found: true,
      status: track?.current_status ?? "In progress",
      courier: track?.courier_name ?? "",
      etd: t.etd ?? "",
      trackUrl: t.track_url ?? "",
      activities: (t.shipment_track_activities ?? []).map((a: any) => ({
        date: a.date,
        activity: a["sr-status-label"] || a.activity,
        location: a.location,
      })),
    });
  } catch {
    return NextResponse.json({ error: "Could not check tracking right now" }, { status: 500 });
  }
}