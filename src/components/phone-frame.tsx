import Image from "next/image";

/** A simple iPhone-style frame around a screenshot. */
export function PhoneFrame({
  src,
  alt,
  className = "",
  sizes = "240px",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[2.4rem] border border-white/15 bg-[#0e0e13] p-[7px] shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8),inset_0_0_0_1px_rgb(255_255_255/0.04)] ${className}`}
    >
      <div className="relative aspect-[786/1596] overflow-hidden rounded-[2rem] bg-black">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        <span
          aria-hidden
          className="absolute top-2 left-1/2 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
