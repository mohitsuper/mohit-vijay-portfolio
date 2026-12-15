import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { reels, storyCategories } from "../data/portfolio.js";
import ReelVideo from "./ReelVideo.jsx";
import Reveal from "./Reveal.jsx";

export default function StoriesSection() {
  const [activeCategory, setActiveCategory] = useState("Wedding");
  const filteredReels = reels.filter(reel => reel.category === activeCategory);

  return <section className="work wrap" id="work">
    <div className="section-top">
      <small>02 / THE REEL DIARY</small>
      <small>A FEW STORIES. MANY MORE TO COME.</small>
    </div>
    <Reveal><h2>SELECTED<br /><em>STORIES.</em></h2></Reveal>
    <div className="story-tabs" role="tablist" aria-label="Story categories">
      {storyCategories.map(category => <button
        key={category}
        type="button"
        role="tab"
        aria-selected={activeCategory === category}
        className={activeCategory === category ? "active" : ""}
        onClick={() => setActiveCategory(category)}
      >{category}</button>)}
    </div>
    {filteredReels.length > 0 ? <div className="grid" role="tabpanel">
      {filteredReels.map(reel => <a
        className="reel-card"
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