export type PhotoboothItem = {
  slug: string;
  name: string;
  category: string;
  coverImage: string;
  description?: string;
  gallery: { src: string; caption?: string }[];
};

// Nema još objavljenih photobooth galerija.
//
// Kad dodaš prvu galeriju ovdje, moraš vratiti i rutu za pojedinačnu galeriju:
// kopiraj natrag mapu `app/photobooth/[slug]/` (backup: outputs/
// removed-photobooth-slug-route). Uz `output: 'export'` Next ne dopušta
// dinamičku rutu bez ijednog `generateStaticParams()` rezultata, pa je ruta
// uklonjena dok je ovo polje prazno. Sitemap se puni automatski odavde.
export const photoboothItems: PhotoboothItem[] = [];

export function getPhotoboothBySlug(slug: string): PhotoboothItem | undefined {
  return photoboothItems.find((p) => p.slug === slug);
}
