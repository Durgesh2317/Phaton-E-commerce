import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function Section({
  title,
  items,
  sliceCount = 6,
  showPrice = true,
  rounded = "rounded-xl",
}) {
  const [showAll, setShowAll] = useState(false);
  const [liked, setLiked] = useState({});
  const scrollRef = useRef(null);

  const toggleLike = (id, e) => {
    e.preventDefault();
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const displayedItems = showAll ? items : items.slice(0, sliceCount);

  const scrollNext = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const scrollPrev = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 relative group">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-sm font-bold uppercase tracking-wide">{title}</h2>
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-gray-700 cursor-pointer hover:underline text-sm"
        >
          {showAll ? "See less..." : "See more..."}
        </button>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-0 cursor-pointer top-1/2 -translate-y-1/2 bg-black text-white p-2 rounded-full shadow-md z-30
                   opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-800"
      >
        ◀
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-0 cursor-pointer top-1/2 -translate-y-1/2 bg-black text-white p-2 rounded-full shadow-md z-30
                   opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-800"
      >
        ▶
      </button>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 scroll-smooth"
      >
        {displayedItems.map((item) => (
          <Link
            key={`${title}-${item.id}`}
            to={`/products/${item.id}`}
            className={`flex-shrink-0 w-48 bg-white ${rounded} overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 snap-start`}
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover rounded-lg"
              />

              <button
                onClick={(e) => toggleLike(item.id, e)}
                className="absolute top-2 left-2 bg-white p-1 rounded-full shadow"
              >
                {liked[item.id] ? "❤️" : "🤍"}
              </button>

              {showPrice && item.price && (
                <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
                  {item.price}
                </span>
              )}
            </div>

            <div className="p-3 text-center mt-2">
              <h3 className="text-sm font-semibold text-gray-950">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
