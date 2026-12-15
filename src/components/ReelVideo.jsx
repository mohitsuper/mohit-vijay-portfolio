import { useEffect, useRef } from "react";

export default function ReelVideo({ src, poster, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { rootMargin: "150px" });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}