import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { reels, storyCategories } from "../data/portfolio.js";
import ReelVideo from "./ReelVideo.jsx";
import Reveal from "./Reveal.jsx";

export default function StoriesSection() {
  const [activeCategory, setActiveCategory] = useState("Wedding");
  const filteredReels = reels.filter(reel => reel.category === activeCategory);

  return <section className="work wrap " id="work">
    <div className="section-top">
      <small>02 / THE REEL DIARY</small>
      <small>A FEW STORIES. MANY MORE TO COME.</small>
    </div>
    <Reveal><h2>SELECTED<br /><em>STORIES.</em></h2></Reveal>
    <div
      className="story-tabs flex flex-wrap items-center gap-2 sm:gap-3 mb-3"
      role="tablist"
      aria-label="Story categories"
    >
      {storyCategories.map(category => <button
        key={category}
        type="button"
        role="tab"
        aria-selected={activeCategory === category}
        className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:text-sm ${
          activeCategory === category
            ? "border-black bg-black text-white"
            : "border-black/20 bg-transparent text-black/70 hover:border-black hover:text-black"
        }`}
        onClick={() => setActiveCategory(category)}
      >{category}</button>)}
    </div>
    {filteredReels.length > 0 ? <div className="!grid !grid-cols-1 !gap-4 xs:!grid-cols-2 sm:!grid-cols-2 lg:!grid-cols-3 xl:!grid-cols-5" role="tabpanel">
      {filteredReels.map(reel => <a
        className="relative block overflow-hidden h-[300px] rounded-lg bg-black/5 sm:h-[250px] lg:h-[300px] xl:h-[400px] object-fit-cover"
        key={reel.number}
        href="https://www.instagram.com/mohitlvijay.creator/"
        target="_blank"
        rel="noreferrer"
      >
        <ReelVideo src={reel.video} poster={reel.poster} label={`${reel.caption} — ${reel.title}`} />
        <div className="overlay">
          <small>{reel.number} / {String(reels.length).padStart(2, "0")}</small>
          <i><Play fill="currentColor" /></i>
          <div>
            <small>{reel.caption}</small>
            <h3>{reel.title}</h3>
          </div> 
          <ArrowUpRight className="arrow" />
        </div>
      </a>)}
    </div> : <p className="story-empty" role="tabpanel">{activeCategory} stories are coming soon.</p>}
    <p className="note">{reels.length} ORIGINAL CLIPS · WEDDING, COMMERCIAL &amp; CREATOR STORIES</p>
  </section>;
}