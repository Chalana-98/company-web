import Work from "@/app/components/Work";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="wrap band">
      <div className="intro">
        <span className="kicker">Personal projects</span>
        <h1>Selected work.</h1>
        <p>Explore two independent applications from our team, from tracking construction costs to finding the right candidate for a role.</p>
      </div>
      <Work filterable />
    </div>
  );
}
