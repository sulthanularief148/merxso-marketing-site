interface MarqueeProps {
  children: React.ReactNode;
  label?: string;
  reverse?: boolean;
}

export default function Marquee({ children, label, reverse = false }: MarqueeProps) {
  return (
    <div
      className={`marquee ${reverse ? 'marquee--reverse' : ''}`}
      role="marquee"
      aria-label={label}
    >
      <div className="marquee__track gap-4">
        <div className="flex shrink-0 gap-4">{children}</div>
        <div className="flex shrink-0 gap-4" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
