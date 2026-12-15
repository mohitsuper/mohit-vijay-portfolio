import { ArrowDownRight } from "lucide-react";
import mainPortrait from "../../assets/image/im2.png";
import firstSubImage from "../../assets/image/20261124_221759.jpg";
import secondSubImage from "../../assets/image/20261126_222201.jpg";

export default function HeroSection() {
  return <section className="hero wrap">
    <p className="eyebrow">● WEDDING BTS · CREATIVE REELS · JAIPUR, INDIA</p>
    <div className="hero-stage">
      <h1>I CAPTURE<br /><span>WHAT OTHERS</span><br />MISS<span className="orange">.</span></h1>
      <div className="hero-photos  ">
        <figure className="hero-main-photo bg-red-500 relative">
          <img src={mainPortrait} className="object-cover" alt="Mohit Vijay, wedding BTS creator" fetchPriority="high" />
          <figcaption>THE GUY BEHIND THE CAMERA ↗</figcaption>
        </figure>

      </div>
      <aside>REAL PEOPLE.<br />REAL MOMENTS.<br /><b>NO SCRIPT.</b></aside>
    </div>
    <div className="hero-bottom">
      <p>Weddings are full of moments you don't plan.<br /><b>Those are the ones I love to capture.</b></p>
      <a className="circle" href="#work"><ArrowDownRight /></a>
      <small>SCROLL TO FEEL THE STORY ↓</small>
    </div>
  </section>;
}