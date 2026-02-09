import Image from "next/image";
import { Section } from "@/components/ui/section";
import { GALLERY, photoSrc } from "@/lib/gallery";

export default function GalleryPage() {
  // Reverse chronological (assuming "2025", "2024", etc.)
  const albums = [...GALLERY].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <Section
      eyebrow="Gallery"
      title="The Files™"
      desc="An archive of recollections caught between the pages. Here is Verba Maximus, over the years."
    >
      <div className="mx-auto max-w-6xl space-y-10">
        

        {/* Albums with sticky year header */}
        {albums.map((album) => (
          <section key={album.year} className="space-y-4">
            <div className="sticky top-16 z-20 -mx-2 rounded-2xl border border-white/10 bg-ink/70 px-2 py-3 backdrop-blur">
              <div className="flex items-end justify-between gap-4">
                <div className="font-display text-2xl text-gold-2">VM {album.year}</div>
                <div className="text-sm text-ash/70">{album.images.length} photos</div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {album.images.map((file) => {
                const src = photoSrc(album, file);
                return (
                  <div
                    key={file}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian/50"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={src}
                        alt={`VM ${album.year} photo`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
