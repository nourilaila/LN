import React from 'react';

interface MaterialSwatchProps {
  label: string;
  color: string;
}

/**
 * Displays a circular colour swatch with a label.
 */
export default function MaterialSwatch({ label, color }: MaterialSwatchProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block w-4 h-4 rounded-full border border-bone-100"
        style={{ backgroundColor: color }}
      />
      <span className="text-sm text-ink-900">{label}</span>
    </div>
  );
}