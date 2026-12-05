"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Floating glass pill; highlights the section currently on screen.
export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // On narrow screens the pill scrolls sideways — keep the active link visible.
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".nav");
    const link = nav?.querySelector<HTMLElement>(".active");
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const left = link ? link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 : 0;
    nav.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <div className="nav-wrap">
      <nav className="nav glass" aria-label="Sections">
        <a href="#top" className="brand">SC</a>
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className={active === i.id ? "active" : ""}>
            {i.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
