type PageHeaderProps = {
  title: string;
  subtitle: string;
};

// Page title sits directly on the page (not in a card) and uses the same scale
// on every route.
export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      <p className="text-muted-foreground text-sm">{subtitle}</p>
    </div>
  );
}
