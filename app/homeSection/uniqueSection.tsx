import { Cloud, Globe, Infinity, Rocket, Settings2, ShieldCheck, Zap } from "lucide-react";
import IconTextCard from "../components/ui/icon-text-card";
import { Reveal } from "../components/ui/Reveal";

const benefits = [
  {
    icon: Cloud,
    title: "Cloud Native & SaaS Development",
    content: "We design and ship production-ready cloud platforms — from multi-tenant SaaS architectures to full DevOps pipelines on AWS, GCP, and Azure. Scale confidently from day one.",
  },
  {
    icon: Rocket,
    title: "Success Redefined",
    content: "Transformative outcomes that elevate your business to new heights. We don't just build software, we build platforms for massive growth.",
  },
  {
    icon: Settings2,
    title: "Customized Solutions",
    content: "Cutting-edge technology, individually tailored to your unique needs.",
  },
  {
    icon: Infinity,
    title: "Solutions that Simplify",
    content: "Solve complex problems with elegant, intuitive solutions.",
  },
  {
    icon: Zap,
    title: "Efficiency Redefined",
    content: "Streamlined processes and unmatched productivity tools designed specifically to cut costs and boost performance.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Support Services",
    content: "Seamless Support, Every Step Guaranteed. Our dedicated team is available 24/7.",
  },
  {
    icon: Globe,
    title: "Pushing Boundaries",
    content: "Anticipating and exceeding industry standards with relentless innovation.",
  },
];

export default function UniqueSection() {
  return (
    <section id="why-us" className="wrap band" aria-labelledby="benefits-heading">
      <Reveal className="intro">
        <span className="kicker">CoreDigit X</span>
        <h2 id="benefits-heading">Why we are different.</h2>
        <p>We combine strategic thinking with technical excellence to deliver products that redefine your industry standards.</p>
      </Reveal>
      <div className="benefits">
        {benefits.map(({ icon: Icon, title, content }, index) => (
          <Reveal key={title} delay={index === 0 ? 0 : ((index - 1) % 3) * 0.09}>
            <IconTextCard title={title} content={content} icon={<Icon aria-hidden size={28} />} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
