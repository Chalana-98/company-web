import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Collaboration from "./components/Collaboration";
import Services from "./components/Services";
import Work from "./components/Work";
import { ContactButton } from "./components/utils/Navbar";
import UniqueSection from "./homeSection/uniqueSection";
import { Reveal } from "./components/ui/Reveal";

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="kicker">Design & engineering studio</span>
          <h1>Software built<br />around <em>you.</em></h1>
          <p>We design and build web apps, mobile products and cloud platforms around the way your business works.</p>
          <div className="hero-actions">
            <ContactButton>Start a project</ContactButton>
            <a className="text-link" href="#work">See our work <ArrowDown size={18} /></a>
          </div>
        </div>
        <Image src="/studio-stack.svg" alt="" className="hero-art" priority width={620} height={550} />
      </section>
      <section id="work" className="wrap band">
        <Reveal className="section-title">
          <div><span className="kicker">Application showcase</span><h2>Selected work.</h2></div>
          <Link className="text-link" href="/Projects">Browse projects <ArrowRight size={18} /></Link>
        </Reveal>
        <Work />
      </section>
      <section className="wrap band">
        <Reveal className="section-title">
          <div><span className="kicker">Our services</span><h2>What we build.</h2></div>
          <Link className="text-link" href="/Services">All services <ArrowRight size={18} /></Link>
        </Reveal>
        <Services />
      </section>
      <UniqueSection />
      <Collaboration />
    </>
  );
}
