export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="card border border-border p-6 hover:-translate-y-1">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-textDark">{service.title}</h3>
      <p className="mt-2 text-sm text-textLight">{service.description}</p>
    </article>
  );
}
