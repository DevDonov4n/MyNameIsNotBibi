"use client";
import { useEffect, useState } from "react";
const lines = [<>Ela tinha um rosto.<br />Ela tinha um nome.</>, <>Aos poucos, o mundo dela<br />foi encolhendo.</>, <>Mas nenhuma mulher<br />é apenas um título.</>];
export function Hero() {
 const [progress,setProgress] = useState(0);
 useEffect(() => {
  let frame=0;
  const update=()=>{ cancelAnimationFrame(frame); frame=requestAnimationFrame(()=>{ const el=document.getElementById("inicio"); if(!el)return; const max=el.offsetHeight-innerHeight; setProgress(max>0?Math.min(1,Math.max(0,-el.getBoundingClientRect().top/max)):0); }); };
  update(); addEventListener("scroll",update,{passive:true}); addEventListener("resize",update);
  return ()=>{cancelAnimationFrame(frame);removeEventListener("scroll",update);removeEventListener("resize",update);};
 },[]);
 const active=progress<.34?0:progress<.68?1:2;
 return <section className="hero" id="inicio"><div className="hero__sticky"><div className="orb orb--a"/><div className="orb orb--b"/>
  <nav className="top"><span>MNNB / AFEGANISTÃO</span><a href="#contexto">Conheça a história ↘</a></nav>
  <div className="hero__center"><p className="eyebrow">UMA CAMPANHA PELA IDENTIDADE E DIGNIDADE</p><div className="hero__lines">{lines.map((line,i)=><p className={i===active?"active":""} key={i}>{line}</p>)}</div><h1>Meu nome<br/><em>não é Bibi.</em></h1><p className="sub">Nenhuma mulher deveria precisar lutar para ser chamada pelo próprio nome.</p></div>
  <div className="bottom"><span>AFEGANISTÃO · 2026</span><span>ROLE PARA CONTINUAR ↓</span><span>01 — 04</span></div><div className="progress" role="progressbar" aria-label="Progresso da apresentação" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress*100)}><span style={{transform:`scaleX(${progress})`}}/></div>
 </div></section>;
}
