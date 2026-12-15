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

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const previewRef = useRef(null);
  const videoRef = useRef(null);
  const activeReel = activeIndex === null ? null : reels[activeIndex] || reels[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (activeIndex !== null && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    return () => video.pause();
  }, [activeIndex]);

  const movePreview = event => {
    if (!previewRef.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const width = 300;
    const height = 390;
    const x = Math.min(window.innerWidth - width - 20, Math.max(20, event.clientX + 28));
    const y = Math.min(window.innerHeight - height - 20, Math.max(20, event.clientY - height / 2));
    gsap.to(previewRef.current, { x, y, duration: 0.48, ease: "power3.out", overwrite: true });
  };

  const showPreview = (index, event) => {
    setActiveIndex(index);
    movePreview(event);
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

    <div className="category-list wrap" onMouseLeave={() => setActiveIndex(null)}>
      {services.map((service, index) => {
        const selected = activeIndex === index;
        return <button
          className={`category-row ${selected ? "is-active" : ""}`}
          key={service}
          type="button"
          onMouseEnter={event => showPreview(index, event)}
          onMouseMove={movePreview}
          onFocus={() => setActiveIndex(index)}
          onBlur={() => setActiveIndex(null)}
          onClick={() => setActiveIndex(current => current === index ? null : index)}
          aria-expanded={selected}
        >
          <span className="category-number">0{index + 1}</span>
          <span className="category-name">{service}</span>
          <span className="category-description">{categoryCopy[index]}</span>
          <ArrowUpRight className="category-arrow" aria-hidden="true" />
          <span className="category-mobile-preview">
            {selected && activeReel && <video src={activeReel.video} poster={activeReel.poster} muted loop playsInline autoPlay />}
          </span>
        </button>;
      })}
    </div>

    <div className={`category-floating-preview ${activeReel ? "is-visible" : ""}`} ref={previewRef} aria-hidden="true">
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
    <div className="category-footer wrap"><span>06 WAYS TO TELL A STORY</span><span>HOVER TO PREVIEW ↗</span></div>
  </section>;
}

function serviceTitle(index) {
  return services[index] || "Wedding BTS";
}
