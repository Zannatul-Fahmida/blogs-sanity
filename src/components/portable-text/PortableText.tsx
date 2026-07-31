'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PortableText as PortableTextComponent, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/react';
import { urlFor } from '@/lib/sanity/image';
import { Check, Copy, ExternalLink, Quote } from 'lucide-react';

function CodeBlock({ value }: { value: { code: string; language?: string } }) {
  const [copied, setCopied] = React.useState(false);

  const copyCode = () => {
    if (!value?.code) return;
    navigator.clipboard.writeText(value.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-8 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xl">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5 text-xs font-mono text-zinc-400">
        <span>{value.language || 'text'}</span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 text-xs text-zinc-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy code
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 text-sm font-mono leading-relaxed">
        <code>{value.code}</code>
      </pre>
    </div>
  );
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => {
      const id = value._key || '';
      return (
        <h2 id={id} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mt-12 mb-4 scroll-mt-24">
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const id = value._key || '';
      return (
        <h3 id={id} className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mt-8 mb-3 scroll-mt-24">
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="text-lg font-semibold text-zinc-900 dark:text-white mt-6 mb-2">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="relative my-8 border-l-4 border-emerald-500 pl-6 py-2 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-r-2xl text-zinc-800 dark:text-zinc-200 font-medium italic text-lg leading-relaxed">
        <Quote className="absolute top-2 right-4 h-8 w-8 text-emerald-500/20" />
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-6 space-y-2.5 list-disc list-inside text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-6 space-y-2.5 list-decimal list-inside text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-zinc-900 dark:text-white">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded-md bg-zinc-100 dark:bg-zinc-800/80 px-1.5 py-0.5 font-mono text-sm text-emerald-600 dark:text-emerald-400">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined;
      const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
      return (
        <Link
          href={value?.href || '#'}
          target={target}
          rel={rel}
          className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-4 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
        >
          {children}
          {target === '_blank' && <ExternalLink className="inline h-3.5 w-3.5" />}
        </Link>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const imageUrl = urlFor(value).width(1200).height(800).quality(90).url();
      return (
        <figure className="my-10 space-y-3">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 shadow-md">
            <Image
              src={imageUrl}
              alt={value.alt || 'Article Image'}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center text-xs text-zinc-500 dark:text-zinc-400 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: CodeBlock,
  },
};

export function PortableText({ value }: { value: PortableTextBlock[] }) {
  if (!value || value.length === 0) return null;
  return (
    <div className="prose dark:prose-invert max-w-none">
      <PortableTextComponent value={value} components={components} />
    </div>
  );
}
