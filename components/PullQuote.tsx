import React from 'react';

export default function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-8 border-l-4 border-terracotta-600 pl-4 italic text-xl font-serif text-terracotta-900">
      {children}
    </blockquote>
  );
}