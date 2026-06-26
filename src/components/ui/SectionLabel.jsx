export default function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] mb-12">
      <span className="text-accent">{index}</span>
      <span className="w-12 h-[1px] bg-line" />
      <span className="text-text-secondary">{title}</span>
    </div>
  );
}
