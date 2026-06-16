export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="mb-3 text-xs uppercase tracking-[0.38em] text-neon">{eyebrow}</p> : null}
      <h2 className="neon-title text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">{description}</p> : null}
    </div>
  );
}
