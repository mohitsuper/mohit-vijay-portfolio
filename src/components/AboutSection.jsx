import mohitImage from "../../assets/image/mohit-vindavan.jpg";


export default function AboutSection() {
  return <section className="about wrap" id="about">
    <figure>
      <img src={mohitImage} className="object-left" alt="Mohit Vijay" loading="lazy" />
      <figcaption>MOHIT VIJAY · JAIPUR</figcaption>
    </figure>
    <div>
      <small>04 / A LITTLE ABOUT ME</small>
      <h2>ONE CAMERA.<br /><em>CURIOUS EYES.</em><br />ENDLESS IDEAS.</h2>
      <p>I'm Mohit — a creator who enjoys finding stories in the middle of all the action. I work around weddings, events and people, turning real moments into short-form videos with personality.</p>
      <p>I also build websites with React and modern web tools. It's my secondary skill — creativity comes first, code comes along for the ride.</p>
      <div className="tags"><span>SHOOTING</span><span>VIDEO EDITING</span><span>STORYTELLING</span><span>REACT / WEB</span></div>
    </div>
  </section>;
}