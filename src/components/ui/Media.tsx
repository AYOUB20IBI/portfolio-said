import Image from "next/image";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { BrandArt, type Brand, type Scene } from "@/components/ui/BrandArt";

/** Real image when `src` is provided, otherwise a generated mockup (brand scene) or composition. */
export function Media({
  src,
  alt,
  art,
  brand,
  scene,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className = "",
}: {
  src?: string;
  alt: string;
  art: number;
  brand?: Brand;
  scene?: Scene;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  if (brand && scene) {
    return <BrandArt brand={brand} scene={scene} title={alt} className={`absolute inset-0 h-full w-full ${className}`} />;
  }
  return <ProjectArt variant={art} title={alt} className={`absolute inset-0 h-full w-full ${className}`} />;
}
