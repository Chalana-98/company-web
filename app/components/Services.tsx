import { ArrowUpRight, Cloud, CodeXml, PenTool } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./ui/Reveal";

const offerings = [
  {
    id: "design", icon: PenTool, title: "Web & mobile design",
    summary: "Test the flow of your product with a working prototype before investing in development.",
    details: [
      ["User research & personas", "Identify who uses the product and what gets in their way."],
      ["Information architecture", "Organize pages, navigation and content around user tasks."],
      ["Interactive prototyping", "Test key journeys with wireframes and clickable screens."],
      ["UI & visual branding", "Define a consistent look across web and mobile interfaces."],
    ],
  },
  {
    id: "development", icon: CodeXml, title: "Software engineering",
    summary: "Build customer apps, online stores and internal tools that connect to your existing systems.",
    details: [
      ["Front-end development", "Responsive interfaces built with React and Next.js."],
      ["Back-end architecture", "APIs and server-side processing for your business rules."],
      ["CMS integration", "WordPress, Sanity and headless content platforms."],
      ["E-commerce", "Shopify, Shopify Plus and custom storefronts."],
      ["iOS & Android apps", "Native mobile experiences for each platform."],
      ["Cross-platform mobile", "Shared codebases with Flutter or React Native."],
      ["Enterprise software", "Internal tools and portals for complex operations."],
      ["Third-party APIs", "Connect the services your team already relies on."],
    ],
  },
  {
    id: "cloud", icon: Cloud, title: "Cloud & SaaS",
    summary: "Launch a subscription product or move an existing system to AWS, Google Cloud or Azure.",
    details: [
      ["Cloud infrastructure", "Architecture, migration and deployment on AWS, GCP and Azure."],
      ["SaaS product development", "Multi-tenant software from architecture through launch."],
      ["Microservices & containers", "Docker and Kubernetes for distributed applications."],
      ["CI/CD & DevOps", "Automated builds, GitOps workflows and deployment pipelines."],
      ["Security & compliance", "Plan controls for SOC 2, GDPR and ISO requirements."],
      ["Observability & analytics", "Monitoring, logs and performance dashboards."],
    ],
  },
];

export default function Services({ detailed = false }: { detailed?: boolean }) {
  return offerings.map(({ id, icon: Icon, title, summary, details }) => (
    <section key={id} id={id} className="offering">
      <Reveal className="service-line">
        <h3><Icon aria-hidden />{title}</h3>
        <p>{summary}</p>
        {!detailed && <Link href={`/Services#${id}`} aria-label={`Explore ${title}`}><ArrowUpRight /></Link>}
      </Reveal>
      {detailed && <dl className="details">{details.map(([name, description]) =>
        <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
      )}</dl>}
    </section>
  ));
}
