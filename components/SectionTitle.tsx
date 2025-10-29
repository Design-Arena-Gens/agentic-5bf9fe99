interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description
}: SectionTitleProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 font-display text-3xl tracking-tight text-base-900 dark:text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base text-base-500">{description}</p>
      ) : null}
    </div>
  );
}
