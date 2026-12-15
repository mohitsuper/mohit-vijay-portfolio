import { forwardRef, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { gsap } from "gsap";
import { reels, services } from "../data/portfolio.js";

const categoryCopy = [
  "The moments that happen between the big moments.",
  "Real laughs, chaos and the bits nobody planned.",
  "Two people. One story. A thousand little moments.",
  "Colour, music, rituals and all the energy in between.",
  "Behind the lens, behind the scenes, in the moment.",
  "Short-form films made to stop the scroll."
];

const categoryVideos = services.map((_, index) => reels[index] ?? null);

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const previewRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!previewRef.current) return;

    gsap.fromTo(
      previewRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [activeIndex]);

  const activeReel = categoryVideos[activeIndex];

  const openReel = () => {
    if (!activeReel?.link) return;
    window.open(activeReel.link, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="work wrap" id="work">
      <div className="section-top">
        <small>02 / THE REEL DIARY</small>
        <small>A FEW STORIES. MANY MORE TO COME.</small>
      </div>

      <Reveal>
        <h2>SELECTED<br /><em>STORIES.</em></h2>
      </Reveal>

      <div
        className="story-tabs flex flex-wrap items-center gap-2 sm:gap-3 mb-3"
        role="tablist"
        aria-label="Story categories"
      >
        {services.map((category, index) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:text-sm ${
              activeIndex === index
                ? "border-black bg-black text-white"
                : "border-black/20 bg-transparent text-black/70 hover:border-black hover:text-black"
            }`}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
          >
            {category}
          </button>
        ))}
      </div>

      {activeReel ? (
        <div
          ref={previewRef}
          className="relative block overflow-hidden h-[300px] rounded-lg bg-black/5 sm:h-[250px] lg:h-[300px] xl:h-[400px]"
          role="tabpanel"
        >
          <ReelVideo
            ref={videoRef}
            src={activeReel.video}
            poster={activeReel.poster}
            label={`${activeReel.caption} — ${activeReel.title}`}
            onClick={openReel}
          />
          <div className="overlay">
            <small>{activeReel.number} / {String(reels.length).padStart(2, "0")}</small>
            <i><Play fill="currentColor" /></i>
            <div>
              <small>{activeReel.caption}</small>
              <h3>{activeReel.title}</h3>
            </div>
            <ArrowUpRight className="arrow" />
          </div>
          <div className="preview-caption">
            <span>MOHIT VIJAY / WEDDING BTS</span>
            <strong>{services[activeIndex] || "Wedding BTS"}</strong>
          </div>
        </div>
      ) : (
        <div role="tabpanel" className="rounded-lg border border-black/10 p-8">
          <strong>{services[activeIndex]}</strong>
          <p>{categoryCopy[activeIndex]}</p>
        </div>
      )}

      <div className="category-footer wrap">
        <span>06 WAYS TO TELL A STORY</span>
        <span>HOVER TO PREVIEW ↗ · TAP TO OPEN</span>
      </div>
    </section>
  );
}

function Reveal({ children }) {
  return <>{children}</>;
}

function ReelVideo({ ref, src, poster, label, onClick }) {
  if (!src) {
    return (
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={poster ? { backgroundImage: `url(${poster})` } : undefined}
      />
    );
  }

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={src}
      poster={poster}
      muted
      loop
      autoPlay
      playsInline
      aria-label={label}
      onClick={onClick}
    />
  );
}
