// BUSCA IMÁGENES en src/assets/icons/ (planes y ventajas),
// en src/assets/logos/ (logos de canales)
// y en src/assets/images/ (banners y recursos visuales).

const icons = import.meta.glob("../assets/icons/*.{png,svg,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const logos = import.meta.glob("../assets/logos/*.{png,svg,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const images = import.meta.glob("../assets/images/hero-*.{png,svg,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function findSrc(
  files: Record<string, string>,
  name: string,
): string | undefined {
  const entry = Object.entries(files).find(([path]) => {
    const file = path.split("/").pop() ?? "";
    const fileName = file.replace(/\.(png|svg|jpe?g|webp)$/i, "");
    return fileName === name;
  });

  return entry?.[1];
}

export function getIconSrc(name: string) {
  return findSrc(icons, name);
}

export function getLogoSrc(name: string) {
  return findSrc(icons, name) ?? findSrc(logos, name);
}

export function getImageSrc(name: string) {
  return findSrc(images, name);
}
