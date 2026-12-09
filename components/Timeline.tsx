"use client";

import { useEffect, useRef } from "react";

const milestones = [
  {
    year: "1919",
    era: "As primeiras conquistas",
    title: "O direito ao voto",
    text: "Durante o reinado de Amanullah Khan, as mulheres conquistaram o direito ao voto — antes de muitos países ocidentais. Reformas também abriram escolas para meninas e questionaram casamentos forçados. Eram avanços importantes, mas ainda desiguais entre cidades e áreas rurais.",
    source: "Parlamento Europeu · História dos direitos das mulheres",
    href: "https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI(2023)747084",
    position: "top",
  },
  {
    year: "1950–1970",
    era: "Uma geração em transformação",
    title: "Universidades, trabalho e vida pública",
    text: "Em Cabul, mulheres passaram a frequentar universidades, trabalhar em diferentes profissões e participar da vida política. Nos anos 1950 e 1960, imagens de estudantes, professoras e profissionais sem o véu integral faziam parte da vida urbana. Essa liberdade, porém, nunca foi igual para todas: áreas rurais continuavam sob normas sociais mais conservadoras.",
    source: "Anistia Internacional · A história por trás das imagens",
    href: "https://www.amnesty.org.uk/knowledge-hub/all-resources/women-in-afghanistan-the-back-story/",
    position: "bottom",
  },
  {
    year: "1964–1978",
    era: "Direitos reconhecidos em lei",
    title: "Representação política e novas oportunidades",
    text: "A Constituição de 1964 reafirmou o voto feminino e permitiu que mulheres concorressem a cargos públicos. Houve mulheres no Parlamento e a primeira ministra do país. O período foi de abertura especialmente nas cidades, mas as conquistas conviviam com desigualdades profundas.",
    source: "Parlamento Europeu · Panorama histórico",
    href: "https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI(2023)747084",
    position: "top",
  },
  {
    year: "1978–1992",
    era: "Reformas em meio à guerra",
    title: "Avanços, conflito e ruptura",
    text: "O governo que chegou ao poder em 1978 promoveu campanhas de alfabetização, educação para meninas e mudanças nas leis de casamento. Ao mesmo tempo, impôs reformas pela força e reprimiu opositores. A invasão soviética, em 1979, ampliou a guerra e desorganizou a vida de milhões de pessoas.",
    source: "Human Rights Watch · Educação em áreas controladas pelo Talibã",
    href: "https://www.hrw.org/report/2020/06/30/you-have-no-right-complain/education-social-restrictions-and-justice-taliban-held",
    position: "bottom",
  },
  {
    year: "1992–1996",
    era: "A guerra civil",
    title: "A liberdade começa a recuar",
    text: "Depois da queda do governo em 1992, facções armadas disputaram o poder. A violência atingiu especialmente as mulheres: escolas fecharam, mulheres foram afastadas de empregos e a insegurança tomou as cidades. O cenário abriu caminho para a ascensão do Talibã.",
    source: "Parlamento Europeu · Guerra civil e direitos",
    href: "https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI(2023)747084",
    position: "top",
  },
  {
    year: "1996–2001",
    era: "Primeiro regime Talibã",
    title: "Mulheres apagadas da vida pública",
    text: "Com a tomada de Cabul, o Talibã proibiu meninas de continuar os estudos e restringiu severamente o trabalho feminino. Mulheres precisavam de acompanhante masculino para circular e enfrentavam regras rígidas de vestimenta. Algumas comunidades mantiveram escolas clandestinas para meninas.",
    source: "Human Rights Watch · Educação sob o Talibã",
    href: "https://www.hrw.org/report/2020/06/30/you-have-no-right-complain/education-social-restrictions-and-justice-taliban-held",
    position: "bottom",
  },
  {
    year: "2001–2021",
    era: "Duas décadas de reconstrução",
    title: "Escolas, universidades e participação",
    text: "Após a queda do primeiro regime Talibã, uma nova Constituição reconheceu a igualdade entre homens e mulheres. Meninas voltaram às escolas, mulheres ingressaram em universidades, no Parlamento, na imprensa e no mercado de trabalho. O progresso foi real, mas desigual e ameaçado por conflitos e violência.",
    source: "Parlamento Europeu · O período 2001–2021",
    href: "https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI(2023)747084",
    position: "top",
  },
  {
    year: "2021–2024",
    era: "O retorno do Talibã",
    title: "Restrições uma após a outra",
    text: "Em agosto de 2021, o Talibã voltou ao poder. Meninas foram impedidas de frequentar o ensino secundário e, depois, universidades; mulheres perderam empregos, acesso a espaços públicos e liberdade de circulação. Em 2024, uma lei ampliou o controle sobre a presença e a voz das mulheres em público.",
    source: "ONU · Cronologia de restrições (2021–2023)",
    href: "https://afghanistan.un.org/sites/default/files/2024-03/Herat%20PDNA%20Final%20Report.pdf",
    position: "bottom",
  },
  {
    year: "2026",
    era: "A disputa pelo próprio nome",
    title: "“Meu nome não é Bibi”",
    text: "Reportagens investigaram relatos de que profissionais de saúde em partes de Balkh teriam recebido instruções verbais para substituir nomes de pacientes por “Bibi” ou referências a parentes homens. O Talibã negou uma ordem oficial; a BBC disse não ter encontrado evidência de um decreto geral. Outras apurações reuniram relatos locais e documentos. O alcance da prática segue contestado — e a identidade das mulheres permanece no centro do debate.",
    source: "The Guardian / Zan Times · BBC Afghan · cobertura e checagem",
    href: "https://www.theguardian.com/global-development/2026/dec/09/afghanistan-taliban-women-names-erased-public-medical",
    secondarySource: "BBC Afghan · O que se sabe sobre os relatos",
    secondaryHref: "https://www.bbc.co.uk/news/articles/ckdd1g9135d3o",
    position: "top",
  },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!section || !track || !fill) return;

    let distance = 0;
    let raf = 0;
    const items = Array.from(track.querySelectorAll<HTMLElement>(".tl-item"));

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    const update = () => {
      const rect = section.getBoundingClientRect();
      const progress = distance === 0
        ? 0
        : Math.min(1, Math.max(0, -rect.top / distance));
      const offset = progress * distance;
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;
      fill.style.width = `${Math.min(track.scrollWidth, offset + window.innerWidth * 0.42)}px`;

      const activeIndex = Math.min(
        items.length - 1,
        Math.round(progress * (items.length - 1))
      );
      items.forEach((item, index) => {
        item.classList.toggle("is-active", index === activeIndex);
        item.classList.toggle("is-past", index < activeIndex);
        if (index === activeIndex) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="tl-scroll" ref={sectionRef} aria-label="Linha do tempo dos direitos das mulheres no Afeganistão">
      <div className="tl-sticky">
        <div className="tl-track" ref={trackRef}>
          <div className="tl-rail" aria-hidden="true">
            <div className="tl-rail-fill" ref={fillRef} />
          </div>
          {milestones.map((item, index) => (
            <article
              className={`tl-item tl-item--${item.position}`}
              key={item.year}
              aria-label={`${item.year}: ${item.title}`}
            >
              <span className="tl-node" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="tl-card">
                <span className="tl-era">{item.era}</span>
                <span className="tl-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="tl-sources">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">{item.source} ↗</a>
                  {item.secondaryHref && (
                    <a href={item.secondaryHref} target="_blank" rel="noopener noreferrer">
                      {item.secondarySource} ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="tl-scroll-hint" aria-hidden="true">Continue rolando para avançar <span>↓</span></div>
      </div>
    </div>
  );
}
