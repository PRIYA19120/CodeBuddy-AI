import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function Card({
  title,
  description,
  image,
  actionLabel = "Open",
  actionHref = "/dashboard",
}: CardProps) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-neutral-800 bg-neutral-900 p-5 text-neutral-100">
      <div className="space-y-3">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-36 w-full rounded-md object-cover"
          />
        ) : (
          <div className="flex h-36 w-full items-center justify-center rounded-md border border-dashed border-neutral-700 bg-neutral-950 text-xs text-neutral-500">
            Preview
          </div>
        )}
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-neutral-400">{description}</p>
      </div>

      <div className="pt-4">
        <Link
          href={actionHref}
          className="inline-block text-sm font-medium text-neutral-200 underline underline-offset-4 hover:text-white"
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}