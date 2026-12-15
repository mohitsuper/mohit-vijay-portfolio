import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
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

// The first six entries in portfolio.js are the six wedding BTS clips.
const categoryVideos = services.map((_, index) => reels[index] ?? null);

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const previewRef = useRef(null);
  const videoRef = useRef(null);
  const activeReel = activeIndex === null ? null : categoryVideos[activeIndex];
  const isDesktopHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (activeIndex !== null && isDesktopHover()) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    return () => video.pause();
  }, [activeIndex]);

  const movePreview = event => {
    if (!previewRef.current || !isDesktopHover()) return;
    const width = 300;
    const height = 390;
    const x = Math.min(window.innerWidth - width - 20, Math.max(20, event.clientX + 28));
    const y = Math.min(window.innerHeight - height - 20, Math.max(20, event.clientY - height / 2));
    gsap.to(previewRef.current, { x, y, duration: 0.48, ease: "power3.out", overwrite: true });
  };

  const openCategory = index => {
    if (!isDesktopHover()) {
      setActiveIndex(current => current === index ? null : index);
    }
  };

  const closeDesktopPreview = () => {
    if (isDesktopHover()) setActiveIndex(null);
  };

  return <section className="category-showcase" id="work">
    <div className="category-heading wrap">
      <div className="section-top">
        <small>02 / THE REEL DIARY</small>
        <small>MOVE THROUGH THE STORIES</small>
      </div>
      <div className="category-intro">
        <h2>THE WEDDING<br /><em>CHAPTERS.</em></h2>
        <p>Every wedding has its own rhythm.<br />Here are the moments I love to capture.</p>
      </div>
    </div>

    <div className="category-list wrap" onMouseLeave={closeDesktopPreview}>
      {services.map((service, index) => {
        const selected = activeIndex === index;
        const reel = categoryVideos[index];
        return <div className="category-item" key={service}>
          <button
            className={`category-row ${selected ? "is-active" : ""}`}
            type="button"
            onMouseEnter={event => {
              if (isDesktopHover()) {
                setActiveIndex(index);
                movePreview(event);
              }
            }}
            onMouseMove={movePreview}
            onFocus={() => { if (isDesktopHover()) setActiveIndex(index); }}
            onBlur={closeDesktopPreview}
            onClick={() => openCategory(index)}
            aria-expanded={selected}
            aria-controls={`category-video-${index}`}
          >
            <span className="category-number">0{index + 1}</span>
            <span className="category-name">{service}</span>
            <span className="category-description">{categoryCopy[index]}</span>
            <ArrowUpRight className="category-arrow" aria-hidden="true" />
          </button>
          <div className={`category-mobile-preview ${selected ? "is-open" : ""}`} id={`category-video-${index}`} aria-hidden={!selected}>
            {selected && reel && <video
              src={reel.video}
              poster={reel.poster}
              muted
              loop
              playsInline
              autoPlay
              controls
              preload="metadata"
            />}
            {selected && !reel && <p>Video coming soon.</p>}
          </div>
        </div>;
      })}
    </div>

    <div className={`category-floating-preview ${activeReel && isDesktopHover() ? "is-visible" : ""}`} ref={previewRef} aria-hidden="true">
      {activeReel && <>
        <div className="preview-media">
          <video ref={videoRef} key={activeReel.video} src={activeReel.video} poster={activeReel.poster} muted loop playsInline preload="metadata" />
          <span className="preview-index">0{activeIndex + 1} / 06</span>
          <span className="preview-play">PLAYING MOMENTS</span>
        </div>
        <div className="preview-caption">
          <span>MOHIT VIJAY / WEDDING BTS</span>
          <strong>{serviceTitle(activeIndex)}</strong>
        </div>
      </>}
    </div>
    <div className="category-footer wrap"><span>06 WAYS TO TELL A STORY</span><span>HOVER TO PREVIEW ↗ · TAP TO OPEN</span></div>
  </section>;
}

function serviceTitle(index) {
  return services[index] || "Wedding BTS";
}
