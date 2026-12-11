type SectionMarkProps = {
  index: string;
  label: string;
  className?: string;
};

const SectionMark = ({ index, label, className = '' }: SectionMarkProps) => {
  return (
    <div className={`section-mark flex items-center gap-3 ${className}`}>
      <span className="font-mono text-[12px] font-medium tracking-[0.14em] text-[var(--accent)]">
        {index}
      </span>
      <span className="h-px w-6 bg-[var(--border-medium)]" aria-hidden="true" />
      <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--text-subtle)]">
        {label}
      </span>
    </div>
  );
};

export default SectionMark;
