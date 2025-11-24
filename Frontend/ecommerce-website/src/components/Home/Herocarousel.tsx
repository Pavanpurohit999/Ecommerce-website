import { useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

const images = [
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1600&q=80&auto=format",
  "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=1600&q=80&auto=format",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80&auto=format",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80&auto=format",
];

export const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  // Auto-slide every 4 sec
  const autoplay = useCallback(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  useEffect(() => {
    const stop = autoplay();
    return stop;
  }, [autoplay]);

  return (
    <div className="overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
      <div className="flex">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="flex-[0_0_100%] relative h-[380px] md:h-[450px]"
          >
            <img
              src={img}
              className="w-full h-full object-cover brightness-[0.75]"
            />

            {/* TEXT OVERLAY */}
            <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16 text-white space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
                Upgrade Your Lifestyle
              </h1>

              <p className="text-white/90 max-w-xl text-lg drop-shadow">
                Explore premium electronics, fashion, furniture & more with
                unbeatable offers.
              </p>

              <button className="bg-white text-black font-semibold px-6 py-2 rounded shadow hover:bg-gray-200 w-fit">
                Shop Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

