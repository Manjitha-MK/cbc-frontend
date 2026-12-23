/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaXmark,
} from "react-icons/fa6";

export default function ImageSlider({ images = [] }) {
  const [activeImage, setActiveImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const validImages = images.filter(Boolean);

  useEffect(() => {
    setActiveImage(0);
  }, [images]);

  const previousImage = () => {
    setActiveImage((current) =>
      current === 0 ? validImages.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveImage((current) =>
      current === validImages.length - 1 ? 0 : current + 1
    );
  };

  if (validImages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full aspect-square bg-[#F8F3EF] rounded-2xl">
        <span className="font-serif text-5xl text-[#D6B59F]">C</span>
        <p className="mt-3 text-xs tracking-widest uppercase text-[#9A8176]">
          Image unavailable
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full">

        {/* MAIN IMAGE */}
        <div className="relative w-full overflow-hidden bg-[#F8F3EF] rounded-2xl aspect-square group">

          <img
            key={activeImage}
            src={validImages[activeImage]}
            alt={`Product image ${activeImage + 1}`}
            className="object-contain w-full h-full p-5 transition-opacity duration-300 sm:p-8"
          />

          {/* IMAGE COUNTER */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-[10px] tracking-wider text-[#5D4941]">
            {String(activeImage + 1).padStart(2, "0")} /{" "}
            {String(validImages.length).padStart(2, "0")}
          </div>

          {/* FULLSCREEN BUTTON */}
          <button
            onClick={() => setIsFullscreen(true)}
            aria-label="View image fullscreen"
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-[#5D4941] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:bg-white"
          >
            <FaExpand className="text-sm" />
          </button>

          {/* PREVIOUS BUTTON */}
          {validImages.length > 1 && (
            <>
              <button
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md text-[#3D302C] flex items-center justify-center shadow-sm hover:bg-[#3D302C] hover:text-white transition-all duration-300"
              >
                <FaChevronLeft className="text-xs" />
              </button>

              {/* NEXT BUTTON */}
              <button
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md text-[#3D302C] flex items-center justify-center shadow-sm hover:bg-[#3D302C] hover:text-white transition-all duration-300"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </>
          )}

        </div>

        {/* THUMBNAILS */}
        {validImages.length > 1 && (
          <div className="flex items-center justify-center gap-3 px-2 pb-2 mt-5 overflow-x-auto">

            {validImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1}`}
                aria-current={activeImage === index ? "true" : undefined}
                className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 p-1 rounded-xl overflow-hidden transition-all duration-300 ${
                  activeImage === index
                    ? "border-2 border-[#B88978] shadow-md"
                    : "border border-[#E8DAD2] opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt={`Product thumbnail ${index + 1}`}
                  className="object-contain w-full h-full rounded-lg bg-[#F8F3EF]"
                />
              </button>
            ))}

          </div>
        )}

      </div>

      {/* FULLSCREEN IMAGE VIEW */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#211A17]/95 backdrop-blur-md"
          onClick={() => setIsFullscreen(false)}
        >

          <button
            onClick={() => setIsFullscreen(false)}
            aria-label="Close fullscreen"
            className="absolute flex items-center justify-center w-12 h-12 text-white transition rounded-full top-6 right-6 bg-white/10 hover:bg-white/20"
          >
            <FaXmark className="text-xl" />
          </button>

          <img
            src={validImages[activeImage]}
            alt="Fullscreen product"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
          />

          {validImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  previousImage();
                }}
                aria-label="Previous image"
                className="absolute flex items-center justify-center text-white transition -translate-y-1/2 rounded-full left-4 sm:left-10 top-1/2 w-11 h-11 bg-white/10 hover:bg-white/20"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                aria-label="Next image"
                className="absolute flex items-center justify-center text-white transition -translate-y-1/2 rounded-full right-4 sm:right-10 top-1/2 w-11 h-11 bg-white/10 hover:bg-white/20"
              >
                <FaChevronRight />
              </button>
            </>
          )}

        </div>
      )}
    </>
  );
}
