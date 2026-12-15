import Reveal from "./Reveal.jsx";

export default function IntroSection() {
  return <section className="intro wrap">
    <Reveal>
      <small>01 / THE POINT OF VIEW</small>
      <h2>NOT JUST THE<br /><em>PERFECT SHOT.</em><br />THE WHOLE STORY.</h2>
    </Reveal>
    <Reveal className="intro-copy">
      <p>From the nervous laughs before the ceremony to the dance-floor madness after it — I capture the in-between moments that make every wedding feel alive.</p>
      <a href="#contact">LET'S MAKE SOMETHING REAL ↗</a>
    </Reveal>
  </section>;
}