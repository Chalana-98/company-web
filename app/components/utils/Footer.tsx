import Link from "next/link";
import { ContactButton } from "./Navbar";
import { Reveal } from "../ui/Reveal";

export default function Footer() {
  return (
    <footer className="studio">
      <div className="wrap">
        <Reveal className="invite">
          <h2>What are you building?</h2>
          <ContactButton>Start a project</ContactButton>
        </Reveal>
        <div className="footline">
          <Link href="/">© {new Date().getFullYear()} CoreDigit X™</Link>
          <span>Nugegoda, Sri Lanka</span>
          <a href="tel:+94765745543">+94 76 574 5543</a>
          <a href="mailto:hello@coredigitx.com">hello@coredigitx.com</a>
        </div>
      </div>
    </footer>
  );
}
