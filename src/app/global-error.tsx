'use client';

import * as React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error('Unhandled global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-6">
          <h1 className="text-4xl font-extrabold">Application Error</h1>
          <p className="text-zinc-400">
            A critical error occurred while loading the application.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-600 transition-colors"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
