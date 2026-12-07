"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { counsellingTopics, site } from "@/lib/site";

type Kind = "prayer" | "counselling";

/**
 * Prayer / counselling request. Nothing is stored on the website: the request is
 * written out and opened in WhatsApp (or email) addressed to the church office,
 * so it goes straight to the pastoral team.
 */
export function RequestForm({ kind, light = false }: { kind: Kind; light?: boolean }) {
  const [sentVia, setSentVia] = useState<"whatsapp" | "email" | null>(null);

  const field = light
    ? "border-b-2 border-ink/30 bg-transparent py-3 text-lg outline-none placeholder:text-ink/50 focus:border-ink"
    : "border-b-2 border-white/25 bg-transparent py-3 text-lg outline-none placeholder:text-cream/45 focus:border-gold";

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const lines =
      kind === "prayer"
        ? [
            "PRAYER REQUEST",
            `Name: ${get("name") || "Anonymous"}`,
            get("phone") ? `Phone: ${get("phone")}` : null,
            `Follow-up call: ${f.get("callback") ? "Yes, please call me" : "No"}`,
            "",
            get("request"),
          ]
        : [
            "COUNSELLING REQUEST",
            `Name: ${get("name")}`,
            `Phone: ${get("phone")}`,
            `Area: ${get("topic")}`,
            get("availability") ? `Best time to reach me: ${get("availability")}` : null,
            ...(get("message") ? ["", get("message")] : []),
          ];
    const text = lines.filter((l) => l !== null).join("\n");
    const title = kind === "prayer" ? "Prayer Request" : "Counselling Request";

    const url =
      via === "email"
        ? `mailto:${site.email}?subject=${encodeURIComponent(`${title} (website)`)}&body=${encodeURIComponent(text)}`
        : `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    if (via === "email") window.location.href = url;
    else window.open(url, "_blank", "noopener");
    setSentVia(via);
  }

  const muted = light ? "text-ink/60" : "text-cream/60";

  return (
    <AnimatePresence mode="wait">
      {sentVia ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <p className="display text-4xl md:text-5xl">
            {kind === "prayer" ? "We're standing with you in prayer." : "Thank you for reaching out."}
          </p>
          <p className={muted}>
            Your request has opened in {sentVia === "email" ? "your email app" : "WhatsApp"}. Press send there to get it to
            the pastoral team{kind === "counselling" ? ", and someone will contact you to arrange a time" : ""}.
          </p>
          <button onClick={() => setSentVia(null)} className={`text-sm underline underline-offset-4 ${muted}`}>
            Didn&apos;t open? Try again
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" exit={{ opacity: 0, y: -10 }} onSubmit={send} className="grid gap-5 sm:grid-cols-2">
          {kind === "prayer" ? (
            <>
              <input name="name" placeholder="Your name (optional)" aria-label="Your name" className={field} />
              <input name="phone" type="tel" placeholder="Phone (optional)" aria-label="Phone number" className={field} />
              <textarea
                name="request"
                required
                rows={4}
                placeholder="How can we pray for you?"
                aria-label="Prayer request"
                className={`${field} resize-none sm:col-span-2`}
              />
              <label className={`flex items-center gap-3 text-sm sm:col-span-2 ${muted}`}>
                <input type="checkbox" name="callback" className="size-4 accent-[#e2a72e]" />
                I&apos;d like someone from the prayer team to call me
              </label>
            </>
          ) : (
            <>
              <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
              <input name="phone" required type="tel" placeholder="Phone number" aria-label="Phone number" className={field} />
              <select name="topic" required defaultValue="" aria-label="Area you'd like help with" className={`${field} sm:col-span-2`}>
                <option value="" disabled>
                  What would you like to talk about?
                </option>
                {counsellingTopics.map((t) => (
                  <option key={t} className="text-ink">
                    {t}
                  </option>
                ))}
              </select>
              <input
                name="availability"
                placeholder="Best days / times to reach you (optional)"
                aria-label="Best time to reach you"
                className={`${field} sm:col-span-2`}
              />
              <textarea
                name="message"
                rows={3}
                placeholder="Anything you'd like us to know beforehand (optional)"
                aria-label="Message"
                className={`${field} resize-none sm:col-span-2`}
              />
            </>
          )}
          <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center">
            <button value="whatsapp" className={`btn ${light ? "btn-dark" : "btn-gold"}`}>
              <MessageCircle className="size-4" /> Send via WhatsApp
            </button>
            <button value="email" className={`inline-flex items-center gap-2 text-sm underline underline-offset-4 ${muted}`}>
              <Mail className="size-4" /> or send by email
            </button>
          </div>
          <p className={`text-xs sm:col-span-2 ${muted}`}>
            Your request goes only to our pastors and prayer team and is kept confidential.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
