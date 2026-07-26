import * as Icons from "lucide-react";

export default function FeatureGrid({ features, columns = 2 }) {
  const gridCols =
    columns === 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2";

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {features.map((feature) => {
        const Icon = Icons[feature.icon] || Icons.Circle;
        return (
          <div key={feature.title} className="card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-heading">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-body">
              {feature.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
