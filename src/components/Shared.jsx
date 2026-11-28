import { Download, ArrowUpRight, Mail, GitFork } from "lucide-react";
import { person } from "../data/portfolio";

export const hasAsset = (path) => __AVAILABLE_ASSETS__.includes(path);
export function Resume({ compact = false }) {
  const label = compact ? "Resume" : "Download Resume";
  const content = (
    <>
      <Download size={15} />
      {label}
    </>
  );
  return hasAsset(person.resume) ? (
    <a download className="btn secondary" href={person.resume}>
      {content}
    </a>
  ) : (
    <button
      className="btn secondary"
      disabled
      title="Résumé PDF is currently unavailable"
      aria-label={label + " (currently unavailable)"}
    >
      {content}
    </button>
  );
}
export function Socials() {
  return (
    <div className="socials">
      {[
        [person.github, "GitHub", <GitFork key="g" size={17} />],
        [
          person.linkedin,
          "LinkedIn",
          <b key="l" className="in-symbol">
            in
          </b>,
        ],
        ["mailto:" + person.email, "Email", <Mail key="m" size={17} />],
      ].map(([href, label, icon]) => (
        <a href={href} key={label}>
          {icon}
          {label}
          <ArrowUpRight size={11} />
        </a>
      ))}
    </div>
  );
}
export function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function Brand() {
  return (
    <a href="#home" aria-label={person.name + " — home"} className="brand">
      <span className="brand-mark" aria-hidden="true">
        <span>p</span>m
      </span>
      <span>{person.name}</span>
    </a>
  );
}
