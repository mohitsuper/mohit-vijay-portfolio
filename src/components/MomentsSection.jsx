import { ArrowUpRight } from "lucide-react";
import { services } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

export default function MomentsSection() {
  return <section className="moments">
    <div className="wrap">
      <small>03 / WHAT I LOVE TO CAPTURE</small>
      <h2>THE MAGIC<br />IS IN THE <em>MESS.</em></h2>
      {services.map((service, index) => <Reveal className="service" key={service}>
        <small>0{index + 1}</small>
        <h3>{service}</h3>
        <ArrowUpRight />
      </Reveal>)}
    </div>
  </section>;
}