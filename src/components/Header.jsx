import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { sections } from "../data/portfolio";
import { Brand, Resume } from "./Shared";

export default function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const toggle = useRef(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    let frame = 0;
    const nodes = sections.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    const update = () => {
      frame = 0;
      const current = nodes
        .filter(
          (node) =>
            node.getBoundingClientRect().top < window.innerHeight * 0.42,
        )
        .at(-1);
      setActive(current?.id || "home");
      document.body.dataset.tone = current?.id || "home";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    document.querySelector("#navigation a")?.focus();
    const escape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="navshell">
        <Brand />
        <nav id="navigation" aria-label="Main" className={open ? "opened" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <Resume compact />
          <button
            className="menu"
            ref={toggle}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
