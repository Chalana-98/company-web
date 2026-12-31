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
  {
    title: "DentaCare Pro", category: "Healthcare", image: "/work/dentacare.webp",
    url: "https://dental-clinic-mu-lake.vercel.app/",
    summary: "Patients can compare dental treatments, check starting prices and book a clinic visit.",
    challenge: "Before making an appointment, patients need to know what the clinic offers, how much a visit might cost and when they can come in.",
    solution: "The clinic homepage pairs treatment descriptions with starting prices in Sri Lankan rupees. Patients can explore the practice, check opening hours and choose between booking online and calling the clinic.",
    stack: ["Next.js", "Treatment directory", "Appointment booking"],
  },
  {
    title: "Serenity Shores Resort", category: "Hospitality", image: "/work/serenity-shores.webp",
    url: "https://hotel-cabana.vercel.app/booking",
    summary: "Guests can compare beachfront cabanas by nightly rate, bedrooms and capacity before requesting a stay.",
    challenge: "A group planning a holiday needs to find a retreat that fits everyone and check the details before sending a reservation request.",
    solution: "The three-step booking flow brings dates, guest count and cabana options together. A stay summary keeps the selection visible as guests enter their details and review the request.",
    stack: ["Next.js", "Cabana selection", "Reservation requests"],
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
            <Reveal delay={(index % 2) * 0.12}>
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
            <span className="kicker">Project showcase / {active.category}</span>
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
