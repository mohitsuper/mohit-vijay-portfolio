import { ArrowDownRight } from "lucide-react";
import mainPortrait from "../../assets/image/20261120_145112.jpg";
import firstSubImage from "../../assets/image/20261126_222201.jpg";
import secondSubImage from "../../assets/image/mohit-vindavan.jpg";

export default function HeroSection() {
  return <section className="hero wrap">
    <p className="eyebrow">● WEDDING BTS · CREATIVE REELS · JAIPUR, INDIA</p>
    <div className="hero-stage">
      <h1>I CAPTURE<br /><span>WHAT OTHERS</span><br />MISS<span className="orange">.</span></h1>
      <div className="hero-photos  ">
        <figure className="hero-main-photo  relative">
          <img src={mainPortrait} className="object-cover" alt="Mohit Vijay, wedding BTS creator" fetchPriority="high" />
          <figcaption>THE GUY BEHIND THE CAMERA ↗</figcaption>
        </figure>
        <div className="hero-subphotos" aria-label="More moments from Mohit's work">
          <img src={firstSubImage} alt="Wedding celebration captured by Mohit" loading="lazy" />
          <img src={secondSubImage} className="object-cover object-left" alt="Behind-the-scenes moment from Mohit's work" loading="lazy" />
        </div>
      </div>
      <aside>REAL PEOPLE.<br />REAL MOMENTS.<br /><b>NO SCRIPT.</b></aside>
    </div>
    <div className="hero-bottom">
      <p>Weddings are full of moments you don't plan.<br /><b>Those are the ones I love to capture.</b></p>
      <a
        className="drive-highlight"
        href="https://drive.google.com/drive/folders/1BzZeyiBmLhEu_GmoPURhE9_cjzxQhhBk"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Mohit Vijay's complete video folder on Google Drive"
      >
        <span className="drive-logo-wrap" aria-hidden="true">
          <svg className="drive-logo" viewBox="0 0 48 42" role="img">
            <path d="M16.2 0h15.6L48 28.2H32.3L16.2 0Z" fill="#fbbc04" />
            <path d="M16.2 0 0 28.2l7.8 13.7L24 13.7 16.2 0Z" fill="#34a853" />
            <path d="M7.8 41.9h32.3L48 28.2H15.7l-7.9 13.7Z" fill="#4285f4" />
          </svg>
        </span>
        <span className="drive-copy">
          <small>ALL WORK · 1 CLICK</small>
          <strong>VIEW MY VIDEOS <span>↗</span></strong>
        </span>
      </a>
      <a className="circle" href="#work" aria-label="Scroll to work"><ArrowDownRight /></a>
      <small>SCROLL TO FEEL THE STORY ↓</small>
    </div>
  </section>;
}