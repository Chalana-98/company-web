import Work from "@/app/components/Work";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="wrap band">
      <div className="intro">
        <span className="kicker">Application showcase</span>
        <h1>Selected work.</h1>
        <p>Explore four independent projects spanning construction, recruitment, dental care and resort bookings.</p>
      </div>
      <Work filterable />
    </div>
  );
}
