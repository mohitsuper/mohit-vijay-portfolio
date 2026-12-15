import Reveal from "./Reveal.jsx";

const steps = ["NOTICE", "SHOOT", "EDIT", "DELIVER"];

export default function ProcessSection() {
  return <section className="process wrap">
    <small>05 / HOW THE STORY HAPPENS</small>
    <div>{steps.map((step, index) => <Reveal key={step}>
      <small>0{index + 1}</small>
      <b>{step}</b>
    </Reveal>)}</div>
  </section>;
}