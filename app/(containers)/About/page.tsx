import Collaboration from "@/app/components/Collaboration";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <div className="wrap band">
        <div className="intro">
          <span className="kicker">About CoreDigit X</span>
          <h1>Built in Sri Lanka.</h1>
          <p>We’re a software design and engineering team based in Nugegoda. We care about clear interfaces, maintainable code and reliable performance. We work closely with the people who use and run each product.</p>
        </div>
        <dl className="stats">
          <div><dt>Years of experience</dt><dd>4+</dd></div>
          <div><dt>Projects delivered</dt><dd>50+</dd></div>
          <div><dt>Client satisfaction</dt><dd>98%</dd></div>
          <div><dt>Ongoing support</dt><dd>24/7</dd></div>
        </dl>
      </div>
      <Collaboration />
    </>
  );
}
