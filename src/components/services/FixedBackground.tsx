'use client';

/**
 * Fixed page background — a covering image locked to the viewport with a
 * forest-green gradient overlay for text readability.
 *
 * Uses fixed-position divs (not background-attachment: fixed) so iOS Safari
 * doesn't break the effect on touch devices.
 *
 * Z-index layering:
 *   - image layer:    z-0 (base)
 *   - overlay layer:  z-[1] (on top of image, below content)
 *   - page content:   z-10 (handled by ServicePageLayout's <main>)
 *   - navigation:     z-[100] (always on top)
 */
interface FixedBackgroundProps {
  image: string;
}

export default function FixedBackground({ image }: FixedBackgroundProps) {
  return (
    <>
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url('${image}')` }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-[1] bg-gradient-to-b from-forest/90 via-forest/85 to-forest/95 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
