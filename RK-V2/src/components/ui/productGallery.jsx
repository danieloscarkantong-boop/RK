import { useState } from "react";

export default function ProductGallery({
  images = [],
  productName = "Product",
}) {
  const [selection, setSelection] = useState({ images, index: 0 });
  const activeIndex = selection.images === images ? selection.index : 0;

  const safeImages = Array.isArray(images) ? images : [];
  const currentImage = safeImages[activeIndex] ?? safeImages[0] ?? "";

  if (safeImages.length === 0) {
    return (
      <div className="flex aspect-square w-full items-center justify-center border border-brand-accent bg-brand-bg text-xs">
        NO IMAGE AVAILABLE
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square w-full overflow-hidden border border-brand-accent">
        <img
          src={currentImage}
          alt={`${productName} - view ${activeIndex + 1}`}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>

      {safeImages.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {safeImages.map((imgUrl, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${imgUrl}-${index}`}
                type="button"
                onClick={() => setSelection({ images, index })}
                aria-label={`View image ${index + 1}`}
                aria-pressed={isActive}
                className={`aspect-square transition-opacity ${
                  isActive
                    ? "ring-1 ring-brand-900"
                    : "ring-1 ring-brand-accent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${productName} thumbnail ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
