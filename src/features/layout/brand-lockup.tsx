import Image from "next/image";

export function BrandLockup() {
  return (
    <span className="inline-flex shrink-0 items-center">
      <Image
        src="/Logo.png"
        alt="Hurghada Zabargad Tours"
        width={1254}
        height={1254}
        sizes="(max-width: 359px) 44px, (max-width: 379px) 48px, (max-width: 639px) 56px, (max-width: 1023px) 68px, 80px"
        className="h-11 w-11 shrink-0 object-contain min-[360px]:h-12 min-[360px]:w-12 min-[380px]:h-14 min-[380px]:w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
        priority
      />
    </span>
  );
}
