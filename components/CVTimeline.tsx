import React from 'react';

interface Item {
  date: string;
  title: string;
  description: string;
}

interface CVTimelineProps {
  sections: { title: string; items: Item[] }[];
}

export default function CVTimeline({ sections }: CVTimelineProps) {
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-lg font-heading mb-2">{section.title}</h3>
          <ul className="space-y-4">
            {section.items.map((item, idx) => (
              <li key={idx} className="flex flex-col md:flex-row md:items-baseline gap-2">
                <span className="font-medium text-terracotta-600 md:w-24">{item.date}</span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-700">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}