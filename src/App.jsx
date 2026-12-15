import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Ticker from "./components/Ticker.jsx";
import IntroSection from "./components/IntroSection.jsx";
import StoriesSection from "./components/StoriesSection.jsx";
import MomentsSection from "./components/MomentsSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ProcessSection from "./components/ProcessSection.jsx";
import ContactSection from "./components/ContactSection.jsx";

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohit Vijay",
  jobTitle: "Wedding BTS & Creative Reels Creator",
  url: "https://mohit-vijay-portfolio.vercel.app/",
  image: "https://mohit-vijay-portfolio.vercel.app/im2.png",
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
  sameAs: [
    "https://www.instagram.com/mohitlvijay.creator/",
    "https://github.com/mohitsuper",
    "https://www.linkedin.com/in/mohit-vijay-2ab470243/"
  ]
};

export default function App() {
  const cursor = useRef(null);

  useEffect(() => {
    const cursorElement = cursor.current;
    if (!cursorElement || matchMedia("(pointer: coarse)").matches) return;

    const move = event => gsap.to(cursorElement, { x: event.clientX, y: event.clientY, duration: .18 });
    const grow = () => cursorElement.classList.add("large");
    const shrink = () => cursorElement.classList.remove("large");
    const interactiveElements = document.querySelectorAll("a,.reel-card");

    addEventListener("mousemove", move);
    interactiveElements.forEach(element => {
      element.addEventListener("mouseenter", grow);
      element.addEventListener("mouseleave", shrink);
    });

    return () => {
      removeEventListener("mousemove", move);
      interactiveElements.forEach(element => {
        element.removeEventListener("mouseenter", grow);
        element.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(".hero .eyebrow", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .55 })
        .fromTo(".hero h1", { y: 75, autoAlpha: 0, rotate: 1 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 1.05, stagger: .08 }, "-=.18")
        .fromTo(".hero figure", { y: 55, autoAlpha: 0, rotate: 12, scale: .92 }, { y: 0, autoAlpha: 1, rotate: 5, scale: 1, duration: .9 }, "-=.65")
        .fromTo(".hero aside", { x: 35, autoAlpha: 0, rotate: 10 }, { x: 0, autoAlpha: 1, rotate: 5, duration: .65 }, "-=.45")
        .fromTo(".hero-bottom > *", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .12 }, "-=.25");
      return () => timeline.kill();
    });

    return () => media.revert();
  }, []);

  return <>
    <Helmet>
      <title>Mohit Vijay | Wedding BTS Creator &amp; Creative Reels in Jaipur</title>
      <meta name="description" content="I capture what others miss. Mohit Vijay creates wedding BTS, funny wedding moments and cinematic short-form reels for couples, photographers and event teams in Jaipur." />
      <meta name="keywords" content="Wedding BTS creator Jaipur, wedding reels creator, wedding behind the scenes, funny wedding reels, event content creator Jaipur, Mohit Vijay" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Mohit Vijay — I Capture What Others Miss" />
      <meta property="og:description" content="Wedding BTS, funny moments and stories worth replaying." />
      <meta property="og:url" content="https://mohit-vijay-portfolio.vercel.app/" />
      <meta property="og:image" content="https://mohit-vijay-portfolio.vercel.app/im2.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href="https://mohit-vijay-portfolio.vercel.app/" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
    <div className="cursor" ref={cursor} />
    <div className="progress" />
    <SiteHeader />
    <main id="top">
      <HeroSection />
      <Ticker />
      <IntroSection />
      <StoriesSection />
      <MomentsSection />
      <AboutSection />
      <ProcessSection />
      <ContactSection />
    </main>
  </>;
}