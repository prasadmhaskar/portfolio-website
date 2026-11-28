import { useState } from "react";
import Screenshot from "./Screenshot";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects } from "../data/projects";
import { Eyebrow, hasAsset } from "./Shared";

function ScreenshotGallery({ screenshots }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="screenshot-gallery">
      <div
        role="group"
        aria-label="DocMind screenshots"
        className="gallery-selector"
      >
        {screenshots.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {shot.caption}
          </button>
        ))}
      </div>
      <Screenshot shot={screenshots[selected]} />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section shell">
      <Eyebrow>Engineering portfolio</Eyebrow>
      <h2>
        Selected projects<span>.</span>
      </h2>
      {projects.map((p, index) => {
        const screenshots = (p.screenshots ?? []).filter((shot) =>
          hasAsset(shot.src),
        );
        return (
          <article className={"project p" + index} key={p.art}>
            <div className="project-cover">
              <div className="plate mono">
                FIG. 0{index + 1} /{" "}
                {p.art === "docmind"
                  ? screenshots.length
                    ? "APPLICATION VIEW"
                    : "RETRIEVAL PIPELINE"
                  : p.art === "orders"
                    ? "EVENT FLOW"
                    : "IDENTITY LAYER"}
              </div>
              {screenshots.length ? (
                <ScreenshotGallery screenshots={screenshots} />
              ) : (
                <img
                  loading="lazy"
                  width="620"
                  height="330"
                  src={"/images/" + p.art + ".svg"}
                  alt={p.subtitle + " architecture illustration"}
                />
              )}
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
              <div className="highlights">
                <h4>Engineering Highlights</h4>
                <ul>
                  {p.highlights.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
              <div className="tags">
                {p.visibleTech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="actions">
                {p.live && (
                  <a
                    className="btn primary magnetic"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                )}
                <a
                  className="btn secondary"
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
                  {screenshots.length > 0 && (
                    <img
                      loading="lazy"
                      width="620"
                      height="330"
                      src={"/images/" + p.art + ".svg"}
                      alt={p.subtitle + " architecture illustration"}
                    />
                  )}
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
        );
      })}
    </section>
  );
}
