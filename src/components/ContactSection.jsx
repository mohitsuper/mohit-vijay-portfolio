import { Instagram, Mail, Phone, Sparkles } from "lucide-react";

export default function ContactSection() {
  return <section className="contact" id="contact">
    <div className="wrap">
      <small>06 / YOUR EVENT. MY CAMERA.</small>
      <h2>GOT A<br /><em>WEDDING?</em><br />LET'S TALK<span>.</span></h2>
      <p>For couples, wedding photographers, event companies and planners — let's create something people will want to watch again.</p>
      <div className="actions">
        <a href="mailto:VIJAYMOHIT265@GMAIL.COM"><Mail /> EMAIL ME ↗</a>
        <a href="tel:+916378494265"><Phone /> CALL 6378494265 ↗</a>
        <a href="https://www.instagram.com/mohitlvijay.creator/" target="_blank" rel="noreferrer"><Instagram /> INSTAGRAM ↗</a>
      </div>
      <footer>
        <span>MOHIT VIJAY © 2026</span>
        <span>MADE WITH FEELING IN JAIPUR, INDIA <Sparkles size={12} /></span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  </section>;
}