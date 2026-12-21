export default function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`font-mono text-xs text-accent/80 tracking-widest uppercase ${className}`}>
      <span aria-hidden="true" className="text-accent/40">{"// "}</span>
      {children}
    </p>
  );
}
