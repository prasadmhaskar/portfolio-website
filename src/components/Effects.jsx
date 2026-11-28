import { useEffect, useRef } from "react";
export default function Effects() {
  const dot = useRef(null),
    ring = useRef(null);
  useEffect(() => {
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      visible = false,
      hovered = null;
    const reset = () => {
      if (hovered) {
        hovered.style.removeProperty("transform");
        hovered.style.removeProperty("--sx");
        hovered.style.removeProperty("--sy");
        hovered = null;
      }
    };
    const hide = () => {
      visible = false;
      document.body.classList.remove("tracked", "hovering");
      cancelAnimationFrame(frame);
      frame = 0;
      reset();
    };
    function tick() {
      x += (tx - x) * 0.25;
      y += (ty - y) * 0.25;
      ring.current.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      frame =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.2
          ? requestAnimationFrame(tick)
          : 0;
    }
    function move(e) {
      if (
        !media.matches ||
        e.pointerType !== "mouse" ||
        e.target.closest(
          "input,textarea,[contenteditable],.prose,.email-row a,details[open] p",
        ) ||
        e.buttons
      ) {
        hide();
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        x = tx;
        y = ty;
        visible = true;
      }
      dot.current.style.transform = "translate3d(" + tx + "px," + ty + "px,0)";
      document.body.classList.add("tracked");
      document.body.classList.toggle(
        "hovering",
        !!e.target.closest("a,summary,button,.project-cover"),
      );
      if (!frame) tick();
      const el = e.target.closest(".magnetic,.project-cover");
      if (el !== hovered) reset();
      if (el) {
        hovered = el;
        const rect = el.getBoundingClientRect(),
          dx = (tx - rect.left) / rect.width - 0.5,
          dy = (ty - rect.top) / rect.height - 0.5;
        if (el.classList.contains("magnetic"))
          el.style.transform = "translate(" + dx * 6 + "px," + dy * 6 + "px)";
        else {
          el.style.transform =
            "perspective(900px) rotateX(" +
            -dy * 2 +
            "deg) rotateY(" +
            dx * 2 +
            "deg)";
          el.style.setProperty("--sx", (dx + 0.5) * 100 + "%");
          el.style.setProperty("--sy", (dy + 0.5) * 100 + "%");
        }
      }
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
      hide();
    };
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("reveal");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        ".timeline article,.skill-grid article,.project,.split>div",
      )
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div aria-hidden="true" className="cursor">
      <i ref={dot} />
      <b ref={ring} />
    </div>
  );
}
