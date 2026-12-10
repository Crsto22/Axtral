import Image from "next/image";
import { cx } from "@/lib/utils";

export function Wordmark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/logos/axtral-mark.png"
        alt=""
        width={512}
        height={383}
        priority={priority}
        className="h-[24px] w-auto"
      />
      <span className="font-display text-[26px] uppercase leading-none tracking-[-0.01em]">
        Axtral
      </span>
      <span className="mb-3 font-mono text-[8px] leading-none text-muted">®</span>
    </span>
  );
}
