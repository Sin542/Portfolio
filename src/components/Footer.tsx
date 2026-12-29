import { person } from "@/resources";
import { Pic } from "./Pic";
import { ThemeRow } from "./ThemePicker";

export function Footer() {
  return (
    <footer className="footer">
      <Pic name="ground" width={2400} height={260} className="ground" />
      <div className="footer-body">
        <div className="wrap">
          <h4>pick a world</h4>
          <ThemeRow />
          <p className="small">
            © {new Date().getFullYear()} {person.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
