"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Demo signup — wire to Mailchimp / Brevo / a form endpoint when going live. */
export function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gold text-ink">
      <div className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:py-24">
        <h2 className="display text-5xl md:text-7xl">Be the first to get updates</h2>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.p
              key="ok"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="display text-4xl"
            >
              Thanks! We got it. See you on Sunday.
            </motion.p>
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -10 }}
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                ["First Name", "text"],
                ["Last Name", "text"],
              ].map(([label, type]) => (
                <input
                  key={label}
                  required
                  type={type}
                  placeholder={label}
                  aria-label={label}
                  className="border-b-2 border-ink/40 bg-transparent py-3 text-lg outline-none placeholder:text-ink/60 focus:border-ink"
                />
              ))}
              <input
                required
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
                className="border-b-2 border-ink/40 bg-transparent py-3 text-lg outline-none placeholder:text-ink/60 focus:border-ink sm:col-span-2"
              />
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-xs text-ink/70">
                  By signing up you agree to receive occasional emails about services, events and news.
                </p>
                <button className="btn btn-dark shrink-0">Sign up</button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
