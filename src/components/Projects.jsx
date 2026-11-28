import { ArrowUpRight, Plus } from "lucide-react";
import { projects } from "../data/projects";
import { Eyebrow, hasAsset } from "./Shared";

export default function Projects() {
  return (
    <section id="projects" className="section shell">
      <Eyebrow>Engineering portfolio</Eyebrow>
      <h2>
        Selected projects<span>.</span>
      </h2>
      {projects.map((p, index) => (
        <article className={"project p" + index} key={p.art}>
          <div className="project-cover">
            <div className="plate mono">
              FIG. 0{index + 1} /{" "}
              {p.art === "docmind"
                ? "RETRIEVAL PIPELINE"
                : p.art === "orders"
                  ? "EVENT FLOW"
                  : "IDENTITY LAYER"}
            </div>
            <img
              loading="lazy"
              width="640"
              height="420"
              src={
                hasAsset(p.screenshot)
                  ? p.screenshot
                  : "/images/" + p.art + ".svg"
              }
              alt={
                hasAsset(p.screenshot)
                  ? p.name + " application"
                  : p.subtitle + " architecture illustration"
              }
            />
          </div>
          <div className="project-text">
            <div className="eyebrow">
              Project 0{index + 1}
              {p.status && <span className="live">{p.status}</span>}
            </div>
            <h3>{p.name}</h3>
            <h4>{p.subtitle}</h4>
            {p.date && <small>Completed {p.date}</small>}
            <p>{p.description}</p>
            <div className="tags">
              {p.tech.slice(0, 4).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="actions">
              {p.live && (
                <a className="btn primary magnetic" href={p.live}>
                  Live Demo <ArrowUpRight size={15} />
                </a>
              )}
              <a className="btn secondary" href={p.repo}>
                GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <details>
            <summary>
              Project Details <Plus size={18} />
            </summary>
            <div className="details-grid">
              <div>
                <h4>Architecture</h4>
                <p>{p.architecture}</p>
                <h4>Engineering challenges</h4>
                <p>{p.challenge}</p>
                <h4>Technologies</h4>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4>Technical features</h4>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </article>
      ))}
    </section>
  );
}
