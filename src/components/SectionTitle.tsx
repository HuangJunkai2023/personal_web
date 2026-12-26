export default function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="page-heading">
      <h1>{title}<span>.</span></h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
