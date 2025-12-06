"use client";

import { FormEvent, useState } from "react";

export default function HomePage() {
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState("");
  const [themes, setThemes] = useState("");
  const [faq, setFaq] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"idle" | "error" | "success">(
    "idle"
  );
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    setStatusType("idle");
    setOutput(null);

    if (!handle || !niche || !themes || !faq) {
      setStatus("Please fill out all required fields.");
      setStatusType("error");
      return;
    }

    try {
      setLoading(true);
      setStatus("Generating your private client opportunity map…");

      const res = await fetch("/api/opportunity-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, niche, themes, faq, email }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      const data = await res.json();
      setOutput(data.text || "");
      setStatus("Done. Scroll to read your opportunity map on the right.");
      setStatusType("success");
    } catch (err: any) {
      console.error(err);
      setStatus(err.message || "Failed to generate your map. Try again.");
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-600/70 bg-slate-900/90 shadow-2xl backdrop-blur-xl p-6 md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/70 bg-sky-900/30 px-3 py-1 text-xs font-medium text-sky-200 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_#7dd3fc]" />
          AI-Powered Private Client Scanner
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-1">
          Find Your $2,000–$5,000 Private Client Opportunities
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mb-5">
          No selling to your audience. No changing your content. Answer a few
          questions and get instant ideas for premium private offers based on
          who you already are.
        </p>

        <div className="grid gap-5 lg:grid-cols-[1.05fr,1.2fr]">
          {/* LEFT: FORM */}
          <div>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-100 flex flex-col gap-1">
                  Name or @handle
                  <input
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
                    placeholder="@vanlifegirl"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    required
                  />
                </label>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-100 flex flex-col gap-1">
                  Your primary niche
                  <select
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    required
                  >
                    <option value="">Select niche</option>
                    <option value="vanlife">Vanlife / Van Build</option>
                    <option value="solo-travel">Solo Travel</option>
                    <option value="digital-nomad">Digital Nomad</option>
                    <option value="budget-travel">Budget Travel</option>
                    <option value="outdoor-adventure">
                      Outdoor Adventure
                    </option>
                    <option value="rv-life">RV Life</option>
                    <option value="overlanding">Overlanding</option>
                    <option value="other">Other</option>
                  </select>
                  <span className="text-[11px] text-slate-400">
                    Choose the category that best matches your content.
                  </span>
                </label>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-100 flex flex-col gap-1">
                  What do you usually talk about or show online?
                  <textarea
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500 min-h-[70px] max-h-[160px]"
                    placeholder="Ex: solo vanlife in my 20s, budgeting on the road, van build progress, mental health while traveling…"
                    value={themes}
                    onChange={(e) => setThemes(e.target.value)}
                    required
                  />
                </label>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-100 flex flex-col gap-1">
                  What’s one thing people ask you about all the time?
                  <textarea
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500 min-h-[70px] max-h-[160px]"
                    placeholder="Ex: how you afford to travel, how you stay safe alone, how you found remote work, how you built your rig, how you edit your videos…"
                    value={faq}
                    onChange={(e) => setFaq(e.target.value)}
                    required
                  />
                </label>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-100 flex flex-col gap-1">
                  Email (optional)
                  <input
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                  />
                  <span className="text-[11px] text-slate-400">
                    Only if you want a copy later.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-600 px-4 py-2 text-sm font-semibold shadow-lg shadow-sky-900/60 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-200/60 border-t-transparent" />
                    Scanning…
                  </>
                ) : (
                  <>Scan My Opportunities</>
                )}
              </button>

              {status && (
                <p
                  className={`text-[11px] mt-1 ${
                    statusType === "error"
                      ? "text-rose-300"
                      : statusType === "success"
                      ? "text-emerald-300"
                      : "text-slate-400"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>
          </div>

          {/* RIGHT: OUTPUT */}
          <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-indigo-900/40 p-3 md:p-4 max-h-[420px] overflow-auto text-xs md:text-[13px] leading-relaxed">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-200 mb-2">
              Your Private Client Opportunity Map
            </div>
            {output ? (
              <pre className="whitespace-pre-wrap font-mono text-[11px] md:text-[12px] text-slate-100">
                {output}
              </pre>
            ) : (
              <div className="text-slate-300">
                <p>
                  Once you hit <span className="font-semibold">“Scan My Opportunities”</span>,
                  you’ll see:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>A snapshot of your monetizable creator identity</li>
                  <li>
                    3–5 types of high-value private clients you could work with
                  </li>
                  <li>3–5 premium offer ideas in the $2,000–$5,000 range</li>
                  <li>
                    A simple breakdown of how much you’re leaving on the table
                    by not doing this yet
                  </li>
                </ul>
                <p className="mt-3 text-slate-400">
                  No funnels. No pressure. Just private, high-ticket ideas based
                  on the life you’re already living.
                </p>
              </div>
            )}
            <p className="mt-3 text-[11px] text-slate-400">
              Built by a fellow creator who wanted more freedom than brand deals
              alone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
