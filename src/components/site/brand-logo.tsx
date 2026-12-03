import Image from "next/image";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact
      ? "inline-flex items-center gap-2 text-base font-semibold tracking-brand-small"
      : "inline-flex items-center gap-2.5 text-brand font-semibold tracking-brand"}>
      <Image src="/icon.svg" alt="" width={36} height={36}
        className={compact ? "size-6 shrink-0" : "size-9 shrink-0"} />
      YesChef
    </span>
  );
}
