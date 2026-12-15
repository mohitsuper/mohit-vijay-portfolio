import { Facebook, Github, Instagram, Linkedin, Mail, MessageCircle, Phone, Sparkles, Youtube } from "lucide-react";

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
        <a className="whatsapp-link" href="https://wa.me/916378494265?text=Hi%20Mohit%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer"><MessageCircle /> WHATSAPP ↗</a>
      </div>
      <nav className="contact-socials" aria-label="Social media links">
        <small>FIND ME ELSEWHERE</small>
        <a href="https://pin.it/2Dx5h3UX0" target="_blank" rel="noreferrer" aria-label="Pinterest"><span className="pinterest-mark">P</span><span>PINTEREST</span></a>
        <a href="https://www.linkedin.com/in/mohit-vijay-2ab470243/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /><span>LINKEDIN</span></a>
        <a href="https://github.com/mohitsuper" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /><span>GITHUB</span></a>
        <a href="https://www.youtube.com/@mohitVijay-m5l" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /><span>YOUTUBE</span></a>
        <a href="https://www.facebook.com/profile.php?id=61582901189724" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /><span>FACEBOOK</span></a>
      </nav>
      <footer>
        <span>MOHIT VIJAY © {new Date().getFullYear()}</span>
        <span>MADE WITH FEELING IN JAIPUR, INDIA <Sparkles size={12} /></span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  </section>;
}