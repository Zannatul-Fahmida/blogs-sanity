'use client';

import * as React from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export function NewsletterCTA() {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section aria-labelledby="newsletter-heading" className="w-full my-16 lg:my-24">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
        {/* Background Decorative Gradients */}
        <div
          className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 text-xs font-semibold text-emerald-400">
            <Mail className="h-3.5 w-3.5" /> Stay Updated
          </div>

          <h2
            id="newsletter-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight"
          >
            Subscribe to our weekly insights
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl mx-auto">
            Get the latest articles on web architecture, software design, and CMS engineering delivered directly to your inbox. No spam, ever.
          </p>

          {submitted ? (
            <div className="inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 px-6 py-4 text-emerald-300 font-semibold animate-in fade-in">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Thank you for subscribing! Check your inbox for confirmation.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-800/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          )}

          <p className="text-xs text-zinc-500">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
