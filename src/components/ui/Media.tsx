import Image from "next/image";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { BrandArt, type Brand, type Scene } from "@/components/ui/BrandArt";

/**
 * Real image when `src` is provided, otherwise a generated mockup (brand scene) or composition.
 * `fit="showcase"` shows the whole image over a blurred copy of itself (no cropping of posters).
 */
export function Media({
  src,
  alt,
  art,
  brand,
  scene,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  fit = "cover",
  className = "",
}: {
  src?: string;
  alt: string;
  art: number;
  brand?: Brand;
  scene?: Scene;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "showcase";
  className?: string;
}) {
  if (src && fit === "showcase") {
    return (
      <>
        <Image src={src} alt="" aria-hidden fill sizes="64px"className="scale-125 object-cover opacity-50 blur-2xl" />
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-contain p-6 drop-shadow-2xl md:p-12 ${className}`} />
      </>
    );
  }
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  if (brand && scene) {
    return <BrandArt brand={brand} scene={scene} title={alt} className={`absolute inset-0 h-full w-full ${className}`} />;
  }
  return <ProjectArt variant={art} title={alt} className={`absolute inset-0 h-full w-full ${className}`} />;
}
