"use client";

import { useState } from "react";
import { Reveal } from "./ui/Reveal";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Modal, ModalBody, ModalContent, ModalHeader, ModalFooter } from "@nextui-org/react";

const projects = [
  {
    title: "Construction Tracker", category: "Construction ERP", image: "/work/constructflow.webp",
    url: "https://construction-tracker-landing.vercel.app/",
    summary: "Contractors can compare progress on site with the cost of the work in one place.",
    challenge: "When schedules, field logs and invoices live in different files, it’s hard to see what a delay means for the budget.",
    solution: "ConstructFlow brings planning, daily site records and billing into a shared project view. The guided demo walks through the workflow from a site update to a cost review.",
    stack: ["React", "TypeScript", "ASP.NET Core"],
  },
  {
    title: "HireLens AI", category: "Recruitment", image: "/work/hirelens.webp",
    url: "https://hire-lens-ai-sand.vercel.app/",
    summary: "Recruiters can find relevant experience even when a resume uses different words from the job description.",
    challenge: "Searching for exact keywords can hide qualified candidates and leaves recruiters to compare resumes one at a time.",
    solution: "HireLens uses semantic search to match skills to a role. Recruiters can review the evidence side by side and prepare interview questions before making their own assessment.",
    stack: ["Next.js", ".NET 8", "OpenAI", "Vector search"],
  },
];

export default function Work({ filterable = false }: { filterable?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<typeof projects[number] | null>(null);
  return (
    <>
      {filterable && <div role="group" aria-label="Filter projects" className="filters">
        {["All", ...projects.map(project => project.category)].map(label =>
          <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
        )}
      </div>}
      <div className="work-grid">
        {projects.filter(project => filter === "All" || filter === project.category).map((project, index) => (
          <article key={project.title}>
            <Reveal delay={index * 0.12}>
            <button className="work-card" onClick={() => setActive(project)} aria-haspopup="dialog"
              aria-label={`View ${project.title} case study`}>
              <span className="screen" data-category={project.category}>
                <Image src={project.image} alt={`${project.title} product preview`} width={1280} height={800} unoptimized />
              </span>
              <span className="work-name">{project.title}<ArrowUpRight aria-hidden /></span>
            </button>
            <p>{project.summary}</p>
            <ul className="stack">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </Reveal>
          </article>
        ))}
      </div>
      {active && <Modal isOpen onClose={() => setActive(null)} size="2xl" scrollBehavior="inside" placement="center">
        <ModalContent>
          <ModalHeader>{active.title}</ModalHeader>
          <ModalBody className="gap-4">
            <Image className="rounded-xl" src={active.image} alt={`${active.title} website`} width={1280} height={800} unoptimized />
            <span className="kicker">Personal project / {active.category}</span>
            <p>{active.challenge}</p><p>{active.solution}</p>
          </ModalBody>
          <ModalFooter><a className="action" href={active.url} target="_blank" rel="noopener noreferrer">
            Visit product site <ArrowUpRight size={18} />
          </a></ModalFooter>
        </ModalContent>
      </Modal>}
    </>
  );
}
