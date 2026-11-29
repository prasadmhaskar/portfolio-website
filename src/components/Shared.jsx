import { Download, ArrowUpRight, Mail } from "lucide-react";
import { person } from "../data/portfolio";

export const hasAsset = (path) => __AVAILABLE_ASSETS__.includes(path);
export function Resume({ compact = false }) {
  return (
    <a
      className="btn secondary"
      href={person.resume}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Download size={15} />
      {compact ? "Resume" : "Download Resume"}
    </a>
  );
}
function GitHubMark() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.6 7.6 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function Socials() {
  return (
    <div className="socials">
      {[
        [person.github, "GitHub", <GitHubMark key="g" />],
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
