import React, { useEffect, useState } from 'react';

interface SectionRevealProps {
  delayMs?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function SectionReveal({
  delayMs = 80,
  children,
  style,
}: SectionRevealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(id);
  }, [delayMs]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(14px)',
        transition:
          'opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}