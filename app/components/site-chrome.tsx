export function PageIntro({
  eyebrow,
  title,
  description,
  imageClass,
}: {
  eyebrow: string;
  title: string;
  description: string;
  imageClass: string;
}) {
  return (
    <section className={`page-intro ${imageClass}`}>
      <div className="page-width page-intro-content">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-description">{description}</p>
      </div>
    </section>
  );
}