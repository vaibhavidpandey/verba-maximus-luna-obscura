import { Section } from "@/components/ui/section";
import { GalleryGrid } from "@/components/gallery-grid";
import { GALLERY_IMAGES } from "@/lib/gallery";

export default function GalleryPage() {
  return (
    <div>
      <Section
        eyebrow="Memories"
        title="Gallery"
        desc="Drop your Google Drive photos into /public/gallery and this becomes a full blown VM scrapbook."
      >
        <GalleryGrid sources={GALLERY_IMAGES} />
      </Section>
    </div>
  );
}
