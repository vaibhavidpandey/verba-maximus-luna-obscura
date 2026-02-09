// lib/gallery.ts

export type GalleryYear = {
  year: string;
  path: string;      // e.g. "/gallery/vm-2024"
  images: string[];  // filenames inside that folder
};

export const GALLERY: GalleryYear[] = [
  {
    year: "2024",
    path: "/gallery/vm-2024",
    images: [
      "_D728869.JPG",
      "_D728907.JPG",
      "_D728913.JPG",
      "_D728927.JPG",
      "_D728928.JPG",
      "_D728929.JPG",
      "_D728931.JPG",
      "_D729441.JPG",
      "_D729500.JPG",
      "_D729519.JPG",
      "_D729621.JPG",
      "_D729680.JPG",
      "_D729685.JPG",
      "Z50_4098.JPG",
      "Z50_4237.JPG",
    ],
  },
  {
    year: "2025",
    path: "/gallery/vm-2025",
    images: [
      "Copy of DSC_1685-2.jpg",
      "Copy of DSC_1749-2.jpg",
      "Copy of DSC_3833-2.jpg",
      "Copy of DSC_3886.jpg",
      "Copy of DSC_3890.jpg",
      "Copy of DSC_3910.jpg",
      "Copy of DSC_4157.jpg",
      "Copy of Z50_2615.jpg",
      "Copy of Z50_2908-4-2.jpg",
      "Copy of Z50_3010-3-2.jpg",
      "Copy of Z50_3042-2.jpg",

      "DSC_3711-2-2.jpg",
      "DSC_3728-2-2.jpg",
      "DSC_1863-2.jpg",
      "DSC_1895-2.jpg",
      "DSC_1898-2.jpg",
      "DSC_2002-2.jpg",
      "DSC_2014-2.jpg",
      "DSC_2018-2.jpg",
      "DSC_3630-2.jpg",
      "DSC_3737-2.jpg",
      "DSC_3758-2.jpg",

      "DSC_3884.JPG",
      "DSC_3913.JPG",
      "DSC_3926.JPG",
      "DSC_3935.JPG",
      "DSC_3947.JPG",
      "DSC_3976.JPG",
      "DSC_3977.JPG",
      "DSC_4075-2.jpg",
      "DSC_4241.JPG",
      "DSC_4604.JPG",
      "DSC_4615.JPG",

      "IMG_3823.JPG",
      "IMG_3829.JPG",
      "IMG_3830.JPG",

      "Z50_2533.jpg",
      "Z50_2557.jpg",
      "Z50_2608.JPG",
      "Z50_2663.JPG",
      "Z50_2668-2.jpg",
      "Z50_2685.JPG",
      "Z50_2863-2.JPG",
      "Z50_2881-2.JPG",
      "Z50_2889-2.JPG",
      "Z50_2975.JPG",
      "Z50_3062.JPG",
    ],
  },
];

// ✅ optional helpers (handy + keeps older imports from breaking)
export const GALLERY_ALBUMS = GALLERY;

// ✅ default export so your import can’t “miss”
export default GALLERY;

export function photoSrc(album: GalleryYear, file: string) {
  // encode spaces etc.
  return `${album.path}/${encodeURIComponent(file)}`;
}
