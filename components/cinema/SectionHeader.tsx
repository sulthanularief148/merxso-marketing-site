import SplitReveal, { type Segment } from './SplitReveal';

interface SectionHeaderProps {
  eyebrow: string;
  segments: Segment[];
  children?: React.ReactNode;
  className?: string;
}

export default function SectionHeader({ eyebrow, segments, children, className = '' }: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
        {eyebrow}
      </p>
      <SplitReveal
        segments={segments}
        className="display-xl text-[clamp(2.1rem,5vw,3.75rem)] text-ink"
      />
      {children && (
        <div className="measure mt-6 text-[16px] leading-relaxed text-ink-secondary sm:text-[18px]">{children}</div>
      )}
    </div>
  );
}
