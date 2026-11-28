import { useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Copy,
  Check,
  Database,
  Cloud,
  Workflow,
  CodeXml,
  FlaskConical,
  Cpu,
  Server,
  MessageSquare,
  GraduationCap,
} from "lucide-react";
import { person, journey, certifications, questions } from "../data/portfolio";
import { portfolioScreenshot } from "../data/projects";
import Screenshot from "./Screenshot";
import { skills } from "../data/skills";
import { Eyebrow, Resume, Socials, hasAsset } from "./Shared";

export function About() {
  return (
    <section id="about" className="paper">
      <div className="shell section split">
        <div>
          <Eyebrow>About me</Eyebrow>
          <h2>
            Behind the
            <br />
            systems<span>.</span>
          </h2>
          {hasAsset(person.photo) && (
            <img
              className="portrait"
              loading="lazy"
              width="600"
              height="600"
              src={person.photo}
              alt={`Portrait of ${person.name}`}
            />
          )}
        </div>
        <div className="prose">
          <p className="lead">
            I’m a Java Full Stack Developer who builds the services behind an
            application and the interfaces people use to interact with them.
          </p>
          <p>
            Across three completed projects, I’ve built REST APIs, secure
            authentication systems, event-driven microservices and RAG-based AI
            applications. My stack includes Java, Spring Boot, React,
            PostgreSQL, Apache Kafka and AWS.
          </p>
          <p>
            I hold a bachelor’s degree in Electronics and Telecommunication
            Engineering and previously worked in business operations. I’m now
            seeking software development opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
export function Assistant() {
  return (
    <section className="assistant">
      <div className="section shell split">
        <div>
          <Eyebrow>DocMind AI</Eyebrow>
          <h2>
            Don’t just read about me. <em>Ask my AI assistant.</em>
          </h2>
          <p>
            Explore my technical skills, projects, education and professional
            background through an interactive assistant powered by DocMind AI.
          </p>
          <a
            className="btn primary magnetic"
            href={person.assistant}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with My AI Assistant <ArrowUpRight size={17} />
          </a>
          <div className="questions">
            <h3>
              <MessageSquare size={18} /> Questions to try
            </h3>
            <ul>
              {questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
        {hasAsset(portfolioScreenshot.src) && (
          <Screenshot shot={portfolioScreenshot} />
        )}
      </div>
    </section>
  );
}
const icons = [Server, CodeXml, Cpu, Workflow, Database, Cloud, FlaskConical];
export function Skills() {
  return (
    <section id="skills" className="paper">
      <div className="section shell">
        <Eyebrow>Toolkit</Eyebrow>
        <h2>
          Technical skills<span>.</span>
        </h2>
        <div className="skill-grid">
          {skills.map(([title, stack], i) => {
            const Icon = icons[i];
            return (
              <article key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <div className="tags">
                  {stack.split(", ").map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Journey() {
  return (
    <section id="journey" className="shell section">
      <Eyebrow>Background</Eyebrow>
      <h2>
        Professional journey<span>.</span>
      </h2>
      <div className="timeline">
        {journey.map(([date, title, org, summary]) => (
          <article key={title}>
            <span className="mono">{date}</span>
            <div>
              <h3>{title}</h3>
              <strong>{org}</strong>
              <p>{summary}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className="cert-title">Certifications &amp; simulations</h3>
      <div className="certs">
        {certifications.map((c) => (
          <div key={c.title}>
            <GraduationCap size={20} />
            {c.url ? <a href={c.url}>{c.title} ↗</a> : c.title}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Contact() {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setFeedback("Email address copied.");
    } catch {
      setFeedback("Select the email address to copy it manually.");
    }
  }
  return (
    <>
      <section id="contact" className="paper">
        <div className="section shell">
          <Eyebrow>Contact</Eyebrow>
          <h2>
            Let’s build something
            <br /> meaningful<span>.</span>
          </h2>
          <p className="lead">Open to software development opportunities.</p>
          <p>{person.roles.join(" · ")}</p>
          <div className="email-row">
            <a href={"mailto:" + person.email}>{person.email}</a>
            <button
              onClick={copy}
              className="copy"
              aria-label="Copy email address"
            >
              {feedback.startsWith("Email") ? (
                <Check size={18} />
              ) : (
                <Copy size={18} />
              )}
            </button>
          </div>
          <span role="status" className="feedback">
            {feedback}
          </span>
          <div className="actions">
            <Resume />
            <Socials />
          </div>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer className="shell">
      <div>
        <strong>{person.name}</strong>
        <p>
          {person.title} · {person.location}
        </p>
        <small>
          © {new Date().getFullYear()} {person.name}
        </small>
      </div>
      <div>
        <Socials />
        <a className="top" href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
