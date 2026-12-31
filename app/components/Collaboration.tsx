import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";

export default function Collaboration() {
  return (
    <section className="wrap band split collaboration">
      <Reveal>
        <Image src="/collaboration.webp" width={1440} height={960} alt="People reviewing a project around a shared table with laptops and notebooks" unoptimized />
      </Reveal>
      <Reveal delay={0.12}>
        <span className="kicker">Working with us</span>
        <h2>See progress as it happens.</h2>
        <p>You work directly with a dedicated team. We agree on milestones, share prototypes and walk you through working software so you can make changes before launch.</p>
        <p>After release, we provide ongoing support, 24/7.</p>
        <Link className="text-link" href="/Process">Explore our process <ArrowRight size={18} /></Link>
      </Reveal>
    </section>
  );
}
