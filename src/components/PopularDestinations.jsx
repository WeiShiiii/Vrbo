import { useRef } from "react";
import PopularCard from "./PopularCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const destinations = [
  {
    title: "Montauk",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Ocean City",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cape May",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "East Hampton",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Fire Island",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=800&q=80",
  },
];

const PopularDestinations = () => {
  const scrollerRef = useRef(null);

  const scroll = (delta) => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: delta,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Popular destinations</h2>
        {/* Optional: could add a "See all" link here */}
      </div>
      <div className="relative">
        {/* Left arrow */}
        <button
          aria-label="Scroll left"
          onClick={() => scroll(-300)}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 items-center justify-center bg-white border rounded-full shadow hover:shadow-md w-10 h-10"
        >
          <FaChevronLeft className="text-gray-700" />
        </button>

        {/* Scroll container */}
        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-2"
        >
          {destinations.map((d, i) => (
            <div key={i} className="snap-start">
              <PopularCard image={d.image} title={d.title} />
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button
          aria-label="Scroll right"
          onClick={() => scroll(300)}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 items-center justify-center bg-white border rounded-full shadow hover:shadow-md w-10 h-10"
        >
          <FaChevronRight className="text-gray-700" />
        </button>
      </div>
    </section>
  );
};

export default PopularDestinations;
