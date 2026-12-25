"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  title: string;
};

const MAX_RETRIES = 2;

const getImageSrc = (url: string, retry: number, attempt: number) => {
  if (retry === 0 && attempt === 0) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}retry=${retry}-${attempt}`;
};

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const uniqueImages = useMemo(
    () => Array.from(new Set((images || []).filter(Boolean))),
    [images],
  );

  const imagesKey = uniqueImages.join("|");

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [retryCounts, setRetryCounts] = useState<Record<string, number>>({});
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [retryingUrls, setRetryingUrls] = useState<Record<string, boolean>>({});
  const [manualAttempt, setManualAttempt] = useState(0);

  const prevImagesKeyRef = useRef(imagesKey);
  const retryCountsRef = useRef<Record<string, number>>({});
  const retryTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>(
    {},
  );

  const clearAllTimers = () => {
    Object.values(retryTimersRef.current).forEach((timer) => {
      clearTimeout(timer);
    });
    retryTimersRef.current = {};
  };

  useEffect(() => {
    if (prevImagesKeyRef.current === imagesKey) return;
    prevImagesKeyRef.current = imagesKey;

    clearAllTimers();
    retryCountsRef.current = {};
    setSelectedIndex(0);
    setRetryCounts({});
    setFailedUrls({});
    setRetryingUrls({});
    setManualAttempt(0);
  }, [imagesKey]);

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  const availableImages = useMemo(
    () => uniqueImages.filter((url) => !failedUrls[url]),
    [uniqueImages, failedUrls],
  );

  const safeIndex =
    availableImages.length > 0 && selectedIndex < availableImages.length
      ? selectedIndex
      : 0;

  const selectedImage = availableImages[safeIndex];
  const hasMultiple = availableImages.length > 1;
  const isRetryingSelected = Boolean(
    selectedImage && retryingUrls[selectedImage],
  );

  const handleImageLoad = (url: string) => {
    if (retryTimersRef.current[url]) {
      clearTimeout(retryTimersRef.current[url]);
      delete retryTimersRef.current[url];
    }

    setRetryingUrls((prev) => {
      if (!prev[url]) return prev;
      const next = { ...prev };
      delete next[url];
      return next;
    });
  };

  const handleImageError = (url: string) => {
    if (failedUrls[url] || retryTimersRef.current[url]) return;

    const currentRetry = retryCountsRef.current[url] || 0;

    if (currentRetry < MAX_RETRIES) {
      setRetryingUrls((prev) => ({ ...prev, [url]: true }));

      retryTimersRef.current[url] = setTimeout(
        () => {
          delete retryTimersRef.current[url];
          const nextCount = currentRetry + 1;
          retryCountsRef.current[url] = nextCount;
          setRetryCounts((prev) => ({ ...prev, [url]: nextCount }));
        },
        800 * (currentRetry + 1),
      );
    } else {
      setRetryingUrls((prev) => {
        if (!prev[url]) return prev;
        const next = { ...prev };
        delete next[url];
        return next;
      });
      setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
    }
  };

  const handleManualRetry = () => {
    clearAllTimers();
    retryCountsRef.current = {};
    setRetryCounts({});
    setFailedUrls({});
    setRetryingUrls({});
    setSelectedIndex(0);
    setManualAttempt((prev) => prev + 1);
  };

  const handlePrev = () => {
    setSelectedIndex(
      (safeIndex - 1 + availableImages.length) % availableImages.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((safeIndex + 1) % availableImages.length);
  };

  return (
    <div className="w-full">
      <div
        tabIndex={hasMultiple ? 0 : undefined}
        onKeyDown={(e) => {
          if (!hasMultiple) return;
          if (e.key === "ArrowLeft") handlePrev();
          if (e.key === "ArrowRight") handleNext();
        }}
        className="group relative h-72 w-full overflow-hidden rounded-2xl border border-gray-200/80 bg-linear-to-br from-[#f4f3fa] to-indigo-50/40 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700/80 dark:from-gray-800 dark:to-gray-900 sm:h-96 md:h-112"
      >
        {selectedImage ? (
          <Image
            key={`${selectedImage}-${retryCounts[selectedImage] || 0}-${manualAttempt}`}
            src={getImageSrc(
              selectedImage,
              retryCounts[selectedImage] || 0,
              manualAttempt,
            )}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
            unoptimized
            onLoad={() => handleImageLoad(selectedImage)}
            onError={() => handleImageError(selectedImage)}
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105 sm:p-6"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center text-gray-500 dark:text-gray-400">
            <span className="text-sm font-medium">No image available</span>

            {uniqueImages.length > 0 && (
              <button
                type="button"
                onClick={handleManualRetry}
                className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
              >
                Retry Images
              </button>
            )}
          </div>
        )}

        {isRetryingSelected && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-gray-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Retrying image...
          </span>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200/80 bg-white/90 text-xl leading-none text-gray-700 shadow-md backdrop-blur-sm transition hover:bg-white hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95 dark:border-gray-700 dark:bg-gray-900/80 dark:text-gray-200 dark:hover:bg-gray-900 dark:hover:text-indigo-400 sm:h-10 sm:w-10"
            >
              &lsaquo;
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200/80 bg-white/90 text-xl leading-none text-gray-700 shadow-md backdrop-blur-sm transition hover:bg-white hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95 dark:border-gray-700 dark:bg-gray-900/80 dark:text-gray-200 dark:hover:bg-gray-900 dark:hover:text-indigo-400 sm:h-10 sm:w-10"
            >
              &rsaquo;
            </button>

            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-gray-900/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm dark:bg-black/60">
              {safeIndex + 1} / {availableImages.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 sm:mt-4 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:pb-0">
          {availableImages.map((image, index) => {
            const isActive = index === safeIndex;
            const retry = retryCounts[image] || 0;

            return (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-[#f4f3fa] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-gray-800 sm:h-20 sm:w-20 ${
                  isActive
                    ? "border-indigo-600 ring-2 ring-indigo-200 dark:border-indigo-400 dark:ring-indigo-900/60"
                    : "border-transparent opacity-75 hover:border-gray-300 hover:opacity-100 dark:hover:border-gray-600"
                }`}
              >
                <Image
                  key={`${image}-${retry}-${manualAttempt}`}
                  src={getImageSrc(image, retry, manualAttempt)}
                  alt={`${title} ${index + 1}`}
                  fill
                  sizes="80px"
                  unoptimized
                  onLoad={() => handleImageLoad(image)}
                  onError={() => handleImageError(image)}
                  className="object-contain p-1.5 sm:p-2"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
