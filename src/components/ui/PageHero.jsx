import Link from "next/link";

export default function PageHero({
  title,
  subtitle,
  description,
  breadcrumbs,
  cta,
}) {
  return (
    <section className="bg-gradient-to-br from-primary-light via-white to-secondary-light">
      <div className="container-site py-12 lg:py-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-1">
                {i > 0 && <span className="mx-1">/</span>}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-body">{crumb.label}</span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-primary"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        {subtitle && (
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            {subtitle}
          </p>
        )}

        <h1 className="font-display text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
            {description}
          </p>
        )}

        {cta && (
          <div className="mt-6">
            <Link href={cta.href} className="btn-primary">
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
