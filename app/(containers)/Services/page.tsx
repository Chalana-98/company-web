import Services from "@/app/components/Services";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <div className="wrap band">
      <div className="intro">
        <span className="kicker">Our services</span>
        <h1>What we build.</h1>
        <p>Start with a design sprint, bring us an existing application, or work with one team from the first sketch through deployment and support.</p>
      </div>
      <Services detailed />
    </div>
  );
}
