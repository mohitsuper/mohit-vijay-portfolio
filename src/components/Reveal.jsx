import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const animation = gsap.fromTo(element, { y: 34, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: .85,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true }
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}