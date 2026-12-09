"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = videoRef.current!;
    const hero = heroRef.current!;
    const bar = barRef.current!;
    const hint = hintRef.current!;
    const ps = Array.from(hero.querySelectorAll<HTMLElement>(".say p"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0;
    let ready = v.readyState >= 1;
    let raf = 0;

    const prog = () => {
      const r = hero.getBoundingClientRect();
      const m = hero.offsetHeight - window.innerHeight;
      return Math.min(1, Math.max(0, -r.top / m));
    };
    const onMeta = () => {
      ready = true;
      try { v.pause(); v.currentTime = 0; } catch {}
    };
    v.addEventListener("loadedmetadata", onMeta);

    const tick = () => {
      const p = prog();
      bar.style.width = p * 100 + "%";
      hint.style.opacity = p > 0.03 ? "0" : "1";
      ps.forEach((e) => {
        const a = Number(e.dataset.a);
        const b = Number(e.dataset.b);
        e.classList.toggle("on", p >= a && p < b);
      });
      if (ready && v.duration) {
        const target = p * (v.duration - 0.05);
        cur += (target - cur) * (still ? 1 : 0.15);
        if (Math.abs(v.currentTime - cur) > 0.02) {
          try { v.currentTime = cur; } catch {}
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  return (
    <header id="hero" ref={heroRef}>
      <div className="stick">
        <video ref={videoRef} muted playsInline preload="auto" src="/scrub.mp4" />
        <div className="shade" />
        <div className="top">Afeganistão · 2026</div>
        <div className="say">
          <p className="on" data-a="0" data-b=".28">Ela tinha um rosto.<br />Ela tinha um nome.</p>
          <p data-a=".28" data-b=".66">Aos poucos, o mundo dela foi encolhendo.</p>
          <p data-a=".66" data-b="1.1">Relatos dizem que agora ela é só “Bibi”.<small>Meu nome não é Bibi.</small></p>
        </div>
        <div className="hint" ref={hintRef}>Role para baixo ↓</div>
        <div className="bar" ref={barRef} />
      </div>
    </header>
  );
}
