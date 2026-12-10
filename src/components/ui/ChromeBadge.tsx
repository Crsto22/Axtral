import { cx } from "@/lib/utils";

function WaveLines({ stroke }: { stroke: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 32"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g className="chrome-wave">
        {Array.from({ length: 6 }).map((_, index) => {
          const y = 2 + index * 5.6;
          const control = y - 2.2;
          const wave = [
            `M-50 ${y}`,
            `Q-37.5 ${control} -25 ${y}`,
            `T0 ${y}`,
            `T25 ${y}`,
            `T50 ${y}`,
            `T75 ${y}`,
            `T100 ${y}`,
            `T125 ${y}`,
            `T150 ${y}`,
            `T175 ${y}`,
            `T200 ${y}`,
            `T225 ${y}`,
            `T250 ${y}`,
          ].join(" ");

          return (
            <path
              key={index}
              d={wave}
              fill="none"
              stroke={stroke}
              strokeWidth="0.65"
            />
          );
        })}
      </g>
    </svg>
  );
}

export function ChromeBadge({
  label,
  index,
  className,
}: {
  label: string;
  index: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "inline-flex items-center drop-shadow-[0_10px_30px_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      <span className="chrome-pill relative inline-flex h-8 items-center overflow-hidden rounded-full px-3.5">
        <WaveLines stroke="rgba(0,0,0,0.17)" />
        <span className="relative font-mono text-[9px] font-bold uppercase leading-none tracking-[0.14em] text-[#0b0b0b]">
          {label}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="h-0.5 w-7 shrink-0 bg-gradient-to-r from-[#cfdbf7] to-accent"
      />

      <span className="chrome-index relative inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <WaveLines stroke="rgba(0,0,0,0.22)" />
        <span className="relative font-mono text-[10px] font-bold leading-none tracking-[0.02em] text-[#0b0b0b]">
          {index}
        </span>
      </span>
    </div>
  );
}
