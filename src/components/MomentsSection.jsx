import { useState } from "react";
import { reels, storyCategories } from "../data/portfolio.js";

export default function MomentsSection() {
  const [activeCategory, setActiveCategory] = useState(storyCategories[0]);
  const activeReels = reels.filter(reel => reel.category === activeCategory);

  const handleTabKeyDown = event => {
    const currentIndex = storyCategories.indexOf(activeCategory);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % storyCategories.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + storyCategories.length) % storyCategories.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = storyCategories.length - 1;
    else return;

    event.preventDefault();
    setActiveCategory(storyCategories[nextIndex]);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[nextIndex].focus();
  };

  return <section className="moments pb-0! bg-[#F3F0E8]!">
    <div className="wrap">
      <small>03 / WHAT I LOVE TO CAPTURE</small>
      <h2>THE MAGIC<br />IS IN THE <em>MESS.</em></h2>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Video categories">
        {storyCategories.map(category => (
          <button
            className={`border border-black/25 px-4 py-3 font-mono text-[10px] uppercase transition-colors hover:border-black ${activeCategory === category ? "bg-black text-[#F3F0E8]" : "bg-transparent text-black"}`}
            id={`moments-tab-${category.toLowerCase().replaceAll(" ", "-")}`}
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            aria-controls="moments-video-panel"
            tabIndex={activeCategory === category ? 0 : -1}
            onClick={() => setActiveCategory(category)}
            onKeyDown={handleTabKeyDown}
          >
            {category}
          </button>
        ))}
      </div>

      <div
        className=" mt-8 grid xl:grid-cols-4! md:grid-cols-3! sm:grid-cols-2! grid-cols-1! gap-3 md:gap-5 xl:gap-6"
        id="moments-video-panel"
        role="tabpanel"
        aria-labelledby={`moments-tab-${activeCategory.toLowerCase().replaceAll(" ", "-")}`}
        tabIndex={0}
      >
        {activeReels.map(reel => (
          <article className="group relative h-100 min-w-0 overflow-hidden rounded-sm bg-black shadow-[0_14px_36px_rgba(17,17,17,0.14)] transition-transform duration-500 hover:-translate-y-1" key={reel.number}>
            <div className="relative h-full w-full overflow-hidden bg-black">
              <video
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                src={reel.video}
                autoPlay
                muted
                playsInline
                loop
                preload="metadata"
                aria-label={`${reel.title}: ${reel.caption}`}
              />
            </div>
            <span className="absolute left-3 top-3 z-10 bg-[#c8ff35] px-2 py-1 font-mono text-[9px] uppercase text-black">
              {reel.number} / {reel.category}
            </span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 bg-linear-to-t from-black/85 via-black/45 to-transparent px-3 pb-12 pt-16 text-white">
              <h3 className="text-sm font-semibold leading-tight">{reel.title}</h3>
              <span className="shrink-0 font-mono text-[9px] uppercase text-white/75">{reel.caption}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>;
}