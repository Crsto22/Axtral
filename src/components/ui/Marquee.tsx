import { cx } from "@/lib/utils";

export function Marquee({
  items,
  className,
  reverse = false,
}: {
  items: readonly string[];
  className?: string;
  reverse?: boolean;
}) {
  const row = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={cx(
        "flex overflow-hidden border-y border-line py-4",
        className,
      )}
    >
      <div
        className={cx(
          "flex w-max items-center gap-10 pr-10",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-10 font-mono text-[10px] uppercase tracking-[0.24em] text-muted"
          >
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
