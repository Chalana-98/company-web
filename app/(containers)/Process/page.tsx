import { Reveal } from "@/app/components/ui/Reveal";

export const metadata = { title: "Process" };

const steps = [
  ["Discovery", "We map the problem, the people who face it and the constraints of your existing systems. Together we decide what success looks like."],
  ["Planning & strategy", "We agree on a first release, split the work into milestones and define who will review each deliverable."],
  ["Design", "You try the key tasks in a clickable prototype. We use your feedback to refine the screens before development."],
  ["Development", "We build the interface, APIs and integrations in working increments so you can review progress as features take shape."],
  ["QA & testing", "We check the main workflows across browsers, devices and operating systems, then review the release with your team."],
  ["Deployment", "We configure the production environment, move the tested release from staging and check the live product. Our team provides ongoing support after launch."],
];

export default function ProcessPage() {
  return (
    <div className="wrap band split">
      <div className="intro">
        <span className="kicker">Our process</span>
        <h1>From brief<br />to launch.</h1>
        <p>Six steps, with time for your team to try the product and shape what comes next.</p>
      </div>
      <ol>{steps.map(([name, detail], index) => (
        <li key={name}>
          <Reveal className="step" delay={index * 0.06}>
            <span className="kicker">0{index + 1}</span><div><h3>{name}</h3><p>{detail}</p></div>
          </Reveal>
        </li>
      ))}</ol>
    </div>
  );
}
