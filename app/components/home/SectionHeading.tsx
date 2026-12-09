import Link from "next/link";

export default function SectionHeading({
  eyebrow,
  title,
  linkLabel,
  linkHref,
}: {
  eyebrow: string;
  title: string;
  linkLabel?: string;
  linkHref?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {linkLabel && linkHref ? (
        <Link className="text-link" href={linkHref}>
          {linkLabel} <span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </div>
  );
}