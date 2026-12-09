"use client";

import { useEffect, useRef } from "react";
import { timeline } from "@/lib/data";

export default function Timeline() {
  const tlRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tl = tlRef.current!;
    const fill = fillRef.current!;
    let raf = 0;
    const update = () => {
      const tr = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - tr.top) / tr.height));
      fill.style.height = p * 100 + "%";
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="tl" ref={tlRef}>
      <i ref={fillRef} />
      {timeline.map((e) => (
        <div key={e.year} className={"ev reveal" + (e.now ? " now" : "")}>
          <div className="yr">{e.year}</div>
          <h3>{e.title}</h3>
          <p>{e.text}</p>
        </div>
      ))}
    </div>
  );
}
