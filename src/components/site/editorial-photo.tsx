import Image from "next/image";

export type Photo = { src: string; alt: string };

export function EditorialPhoto({ photo, aspect = "aspect-feature", sizes = "(min-width: 64rem) 34rem, (min-width: 48rem) 50vw, 100vw", preload = false }: {
  photo: Photo;
  aspect?: "aspect-feature" | "aspect-video";
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <div className={`editorial-photo relative overflow-hidden bg-muted ${aspect}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} className="object-cover" />
    </div>
  );
}
