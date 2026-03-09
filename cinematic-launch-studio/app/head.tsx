export default function Head() {
  return (
    <>
      <link rel="preload" href="/models/product.glb" as="fetch" crossOrigin="anonymous" />
      <link rel="preload" href="/images/hero-poster.webp" as="image" />
    </>
  );
}
