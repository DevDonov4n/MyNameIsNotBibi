import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import RevealObserver from "@/components/RevealObserver";
import { stats, news, help, actions } from "@/lib/data";

export default function Page() {
  return (
    <>
      <RevealObserver />
      <Hero />
      <main>
        <section className="s">
          <div className="wrap reveal">
            <p className="eyebrow">O que está acontecendo</p>
            <h2>Um nome é identidade</h2>
            <p>No fim de novembro de 2026, uma investigação do The Guardian com o Zan Times, replicada pelo El País, relatou que autoridades talibãs da província de Balkh, no norte do <b>Afeganistão</b>, teriam orientado profissionais de saúde a não registrar o nome das mulheres em prontuários e receitas, usando “Bibi” no lugar.</p>
            <p>Ativistas alertam para o risco médico: se toda paciente é “Bibi”, erros de diagnóstico e de medicação ficam muito mais prováveis. Há também relatos de mulheres chamadas de “vovó” ou até de animais.</p>
            <div className="note"><b>Transparência:</b> o Ministério da Saúde do Talibã chamou os relatos de falsos em 2 de dezembro, e a BBC Pashto não encontrou evidência de uma proibição oficial nos serviços que consultou. Parte dos ativistas fala de um costume social antigo de não pronunciar nomes femininos, agora agravado pelo contexto de repressão. A discussão continua aberta, e é por isso que vale ler as fontes abaixo.</div>
            <div className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.n}><strong>{s.n}</strong><span>{s.t}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <p className="eyebrow">Como chegamos até aqui</p>
            <h2 className="big reveal">Primeiro, a escola.<br />Depois, o trabalho.<br />Agora, relatam, <em>o nome.</em></h2>
            <p className="reveal">Não começou com um decreto. Existe um costume antigo de não dizer o nome de uma mulher em público, e ele colidiu com um poder que, desde 2021, fecha uma porta por vez.</p>
            <Timeline />
          </div>
        </section>

        <section className="s">
          <div className="wrap reveal">
            <p className="eyebrow">A resposta</p>
            <h2>Notícias sobre o movimento</h2>
            <p>Mulheres afegãs dentro e fora do país estão respondendo com campanhas e protestos.</p>
            <div className="grid">
              {news.map((n) => (
                <a className="card news-card" key={n.url} href={n.url} target="_blank" rel="noopener noreferrer">
                  {n.image && (
                    <div className="news-image">
                      <img src={n.image} alt={n.imageAlt ?? ""} loading="lazy" />
                      {n.imageCredit && <span>{n.imageCredit}</span>}
                    </div>
                  )}
                  <div className="news-card-content">
                    <div className="src">{n.src}</div>
                    <h3>{n.title}</h3>
                    <p>{n.text}</p>
                    <div className="go">{n.cta}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="s help">
          <div className="wrap reveal">
            <p className="eyebrow">Como ajudar</p>
            <h2>Transforme indignação em ação</h2>
            <div className="grid three">
              {help.map((h) => (
                <a className="card" key={h.url} href={h.url} target="_blank" rel="noopener">
                  <div className="src">{h.src}</div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                  <div className="go">Visitar site →</div>
                </a>
              ))}
            </div>
            <ul className="act">
              {actions.map((a) => (
                <li key={a.b}><b>{a.b}</b>{a.t}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="s purpose">
          <div className="wrap reveal">
            <p className="eyebrow">Por que esta página existe</p>
            <h2>Hoje, são mulheres afegãs. Amanhã, quem será?</h2>
            <p className="purpose-lead">O que impede que, no futuro, sejam nossas companheiras, nossas mães, nossas irmãs, nossas amigas — mulheres que fazem parte da nossa própria vida?</p>
            <p>A distância pode fazer parecer que essa realidade não nos diz respeito. Mas direitos não são garantias eternas: precisam ser reconhecidos, protegidos e defendidos. Quando a liberdade de alguém é retirada e o mundo se acostuma a assistir em silêncio, abre-se espaço para que outras violações avancem sem resistência.</p>
            <p>Esta página nasceu para aproximar essa realidade de quem talvez nunca tenha parado para olhar. Para informar, orientar e dar visibilidade às vozes das mulheres afegãs — sem apagar as nuances, sem transformar relatos ainda contestados em certezas e sem esquecer que, por trás de cada notícia, existem pessoas reais.</p>
            <p className="purpose-emphasis">Ainda podemos fazer algo. Podemos buscar informação confiável, ouvir quem está vivendo essa realidade, compartilhar histórias com responsabilidade, apoiar organizações sérias e cobrar que governos e instituições não desviem o olhar.</p>
            <p className="purpose-final">Não espere que a injustiça chegue à sua porta para reconhecer que ela importa. O nome delas importa. A liberdade delas importa. E a nossa capacidade de não permanecer em silêncio também.</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">Página informativa, com dados de reportagens e relatórios publicados em novembro e dezembro de 2026. Os links levam a sites externos. Verifique as fontes antes de compartilhar.</div>
      </footer>
    </>
  );
}
