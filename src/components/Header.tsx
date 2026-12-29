import Link from "next/link";
import { person } from "@/resources";
import { Nav } from "./Nav";
import { ThemePicker } from "./ThemePicker";

export function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand">
          {person.name}
        </Link>
        <Nav className="nav" />
        <ThemePicker />
      </div>
      <Nav className="mobile-nav" />
    </header>
  );
}
