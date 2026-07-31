import * as React from 'react';

interface HighlightTextProps {
  text: string;
  query?: string;
  className?: string;
}

export function HighlightText({ text, query = '', className = '' }: HighlightTextProps) {
  if (!query.trim() || !text) {
    return <span className={className}>{text}</span>;
  }

  // Escape special regex characters in search query
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark
            key={index}
            className="bg-emerald-500/20 text-emerald-900 dark:bg-emerald-400/30 dark:text-emerald-200 rounded-xs px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}
