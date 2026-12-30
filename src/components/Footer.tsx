import { person } from "@/resources";
import { Scene } from "./Scene";
import { Walker } from "./Walker";
import "./walker-places.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="walk-ground">
        {/* the same picture as the top of the home page, drawn smaller */}
        <Scene page="home" small />
        <Walker />
      </div>
      <div className="footer-body">
        <div className="wrap">
          <p className="small">
            © {new Date().getFullYear()} {person.name}
          </p>
                    <p className="small">
            Based on <a href="https://github.com/umutxyp/Personal-Website">Seven Painted Worlds</a> by umutxyp (MIT)
          </p>
        </div>
      </div>
    </footer>
  );
}
