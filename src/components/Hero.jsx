import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Server,
  Workflow,
  Cpu,
} from "lucide-react";
import { person } from "../data/portfolio";
import { Resume, Socials } from "./Shared";
export default function Hero() {
  const [firstName, ...familyName] = person.name.split(" ");
  const hero = useRef(null),
    reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 45]);
  return (
    <section id="home" ref={hero} className="hero">
      <div className="shell hero-main">
        <div className="hero-copy">
          <div className="availability">
            <i />
            Available for opportunities
          </div>
          <p className="greeting">Hi, I’m</p>
          <h1>
            {firstName}
            <br />
            {familyName.join(" ")}
            <span>.</span>
          </h1>
          <p className="role">
            <span aria-hidden="true">&gt;_</span> {person.title}
          </p>
          <p className="intro">
            Building secure backend systems, event-driven microservices and
            AI-powered full-stack applications.
          </p>
          <p className="hero-stack">Java · Spring Boot · React · Kafka · AWS</p>
          <div className="actions">
            <a className="btn primary magnetic" href="#projects">
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <Resume />
          </div>
          <Socials />
        </div>
        <figure className="hero-art">
          <div className="figure-head">
            <span>
              <b /> SYS.ARCH
            </span>
            <span>FIG. 01</span>
          </div>
          <motion.img
            style={{ y: reduce ? 0 : y }}
            fetchPriority="high"
            src="/images/system-core.svg"
            width="660"
            height="500"
            alt="Isometric schematic of a layered computing system with connected circuits"
          />
          <figcaption>
            <span className="cross">+</span> Distributed system architecture{" "}
            <span className="cross">+</span>
          </figcaption>
        </figure>
      </div>
      <div className="shell hero-foot">
        <a href="#about">
          <ArrowDown size={15} /> Scroll to explore
        </a>
        <span>
          <MapPin size={14} />
          {person.location}
        </span>
      </div>
      <div className="focus-strip">
        <div className="shell">
          <span className="focus-label">Focus areas</span>
          {[
            [Server, "Backend engineering"],
            [Workflow, "Distributed systems"],
            [Cpu, "AI-powered applications"],
          ].map(([Icon, label]) => (
            <span key={label}>
              <Icon size={18} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
