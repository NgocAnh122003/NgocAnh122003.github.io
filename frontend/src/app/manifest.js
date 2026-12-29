import { SITE } from "@/data/site";

export const dynamic = "force-static";

// manifest.webmanifest — cho phép "Thêm vào MH chính" trên iPhone/Android, mở toàn màn hình như app
export default function manifest() {
  return {
    name: `${SITE.brand} – ${SITE.teacherName}`,
    short_name: SITE.brand,
    description: SITE.description,
    lang: "vi",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fffaf0",
    theme_color: "#7c3aed",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
