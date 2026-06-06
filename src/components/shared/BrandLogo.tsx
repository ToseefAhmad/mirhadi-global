import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant: "main" | "footer" | "mark";
  className?: string;
  linkToHome?: boolean;
  priority?: boolean;
};

const config = {
  main: {
    src: siteConfig.assets.mainLogo,
    width: 180,
    height: 72,
    className: "h-9 w-auto sm:h-10 md:h-12",
  },
  footer: {
    src: siteConfig.assets.footerLogo,
    width: 280,
    height: 80,
    className: "h-14 w-auto max-w-[260px] sm:h-16",
  },
  mark: {
    src: siteConfig.assets.brandMark,
    width: 200,
    height: 200,
    className: "h-28 w-auto md:h-32 lg:h-36",
  },
} as const;

export function BrandLogo({
  variant,
  className,
  linkToHome = true,
  priority = false,
}: BrandLogoProps) {
  const { src, width, height, className: sizeClass } = config[variant];

  const image = (
    <Image
      src={src}
      alt={siteConfig.brandName}
      width={width}
      height={height}
      priority={priority}
      className={cn(sizeClass, className)}
    />
  );

  if (linkToHome) {
    return (
      <Link href="/" className="inline-flex shrink-0 items-center focus-ring rounded-lg">
        {image}
      </Link>
    );
  }

  return image;
}
