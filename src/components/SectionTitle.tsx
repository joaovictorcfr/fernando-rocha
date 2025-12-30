type SectionTitleProps = {
  id?: string;
  title: string;
  highlight?: string;
  description?: string;
};

export function SectionTitle({
  id,
  title,
  highlight,
  description,
}: SectionTitleProps) {
  return (
    <div className="space-y-3">
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
      >
        {title}{" "}
        {highlight && (
          <span className="bg-linear-to-r from-blue-100 to-blue-950 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="text-sm text-slate-300 sm:text-base">{description}</p>
      )}
    </div>
  );
}


