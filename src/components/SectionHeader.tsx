interface SectionHeaderProps {
  number: string;
  title: string;
  headingId?: string;
  lead?: string;
  className?: string;
}

export function SectionHeader({
  number,
  title,
  headingId,
  lead,
  className = '',
}: SectionHeaderProps) {
  return (
    <header className={`section-header ${className}`.trim()}>
      <span className="section-index" aria-hidden="true">
        {number}
      </span>
      <div>
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {lead ? <p className="section-lead">{lead}</p> : null}
      </div>
    </header>
  );
}
