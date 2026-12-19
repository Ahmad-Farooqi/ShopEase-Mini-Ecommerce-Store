"use client";

import { useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="w-full">
      <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-[#f4f3fa] dark:bg-gray-800 md:h-112">
        <Image
          src={selectedImage}
          alt={title}
          fill
          unoptimized
          className="object-contain p-6"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => setSelectedImage(image)}
              className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-[#f4f3fa] dark:bg-gray-800 ${
                selectedImage === image
                  ? "border-indigo-600 dark:border-indigo-400"
                  : "border-transparent"
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={image}
                alt={`${title} ${index + 1}`}
                fill
                unoptimized
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
