export type Resource = { source: string; category: string; title: string; description: string; href: string };

export const stats = [
  {
    value: "2,6 milhões",
    label: "de meninas impedidas de frequentar o ensino secundário desde 2021.",
    source: "UNESCO e UNICEF · nov. 2026",
    sourceHref: "https://www.unicef.org/afghanistan/press-releases/more-half-primary-school-age-children-afghanistan-outside-formal-education-unesco",
  },
  {
    value: "100+",
    label: "decretos que restringem direitos de mulheres e meninas desde 2021.",
    source: "ONU Mulheres · nov. 2026",
    sourceHref: "https://brasil.unwomen.org/pt-br/stories/noticia/2026/11/briefing-de-imprensa-afeganistao",
  },
  {
    value: "22 milhões",
    label: "de mulheres e meninas sob risco crescente de perder acesso a serviços de saúde.",
    source: "ONU Mulheres · nov. 2026",
    sourceHref: "https://brasil.unwomen.org/pt-br/stories/noticia/2026/11/briefing-de-imprensa-afeganistao",
  },
];

export const timeline = [
  {
    year: "2017",
    title: "“Where Is My Name?”",
    text: "A ativista afegã Lalah Osmany lança uma campanha para defender a inclusão dos nomes das mulheres em documentos públicos e familiares.",
  },
  {
    year: "2020",
    title: "Um avanço na identificação",
    text: "O gabinete do governo afegão aprova a inclusão voluntária dos nomes das mães em documentos, após anos de mobilização por reconhecimento e identidade.",
  },
  {
    year: "2021",
    title: "O Talibã retoma o poder",
    text: "Em agosto, o Talibã assume novamente o controle do Afeganistão. Restrições à educação, ao trabalho e à participação pública das mulheres se intensificam.",
  },
  {
    year: "2022",
    title: "Portas da educação se fecham",
    text: "Meninas são impedidas de continuar os estudos formais além do sexto ano. Em dezembro, mulheres também são excluídas das universidades.",
  },
  {
    year: "2024",
    title: "Restrições ganham força de lei",
    text: "A Lei de Promoção da Virtude e Prevenção do Vício amplia o controle sobre a vida pública. Em dezembro, novas restrições atingem a formação médica de mulheres.",
  },
  {
    year: "2026",
    title: "Relatos sobre o uso de “Bibi”",
    text: "Reportagens e profissionais de saúde relatam instruções verbais em algumas unidades de Balkh para substituir nomes de pacientes por termos genéricos. As autoridades negam uma proibição oficial.",
  },
  {
    year: "HOJE",
    title: "O alcance segue em debate",
    text: "Em 7 de dezembro, fontes ouvidas pela Afghanistan International disseram que nomes reais voltaram a aparecer em receitas de quatro farmácias de Mazar-e-Sharif. Isso não comprova que a prática tenha cessado em todos os serviços.",
  },
];

export const reports: Resource[] = [
  {
    source: "The Guardian + Zan Times",
    category: "Investigação · nov. 2026",
    title: "Relatos de instruções verbais em Balkh",
    description: "A investigação conjunta reuniu entrevistas com profissionais de saúde e pacientes. O texto foi atualizado para esclarecer a origem dos relatos.",
    href: "https://www.theguardian.com/global-development/2026/nov/12/taliban-ban-male-doctors-treating-women-afghanistan",
  },
  {
    source: "El País",
    category: "Reportagem · nov. 2026",
    title: "Mulheres afegãs relatam apagamento de seus nomes",
    description: "Reportagem sobre as denúncias e o contexto social de restrições à identidade pública das mulheres.",
    href: "https://english.elpais.com/international/2026-11-23/afghan-women-stripped-of-their-names-are-called-granny-or-goat.html",
  },
  {
    source: "BBC Afghan",
    category: "Apuração · dez. 2026",
    title: "O que se sabe sobre a denúncia?",
    description: "A BBC informou não ter encontrado evidências de uma ordem oficial ou de uma prática generalizada nos serviços que consultou.",
    href: "https://www.bbc.com/news/articles/ckdd1g9135d3o",
  },
  {
    source: "Afghanistan International",
    category: "Atualização · 7 dez. 2026",
    title: "Nomes voltam a aparecer em receitas de farmácias",
    description: "Fontes de quatro farmácias relataram a volta do uso dos nomes reais em Mazar-e-Sharif; o alcance da mudança permanece incerto.",
    href: "https://www.afintl.com/en/202612078833",
  },
  {
    source: "RFE/RL",
    category: "Campanha · dez. 2026",
    title: "#MyNameIsNotBibi: mulheres reivindicam o direito ao próprio nome",
    description: "A reportagem acompanha a campanha e registra as versões divergentes sobre as instruções atribuídas a autoridades locais.",
    href: "https://www.rferl.org/a/afghan-women-my-name-is-not-bibi-my-name-is-not-bibi-social-media-campaign/33912714.html",
  },
  {
    source: "UNESCO + UNICEF",
    category: "Educação · nov. 2026",
    title: "Mais de 2,6 milhões de meninas sem acesso ao ensino secundário",
    description: "Dados sobre a exclusão educacional de meninas e mulheres no Afeganistão desde 2021.",
    href: "https://www.unicef.org/afghanistan/press-releases/more-half-primary-school-age-children-afghanistan-outside-formal-education-unesco",
  },
  {
    source: "ONU Mulheres",
    category: "Direitos e saúde · nov. 2026",
    title: "Restrições crescentes afetam o acesso à saúde",
    description: "Briefing sobre os decretos que restringem direitos e o risco de exclusão de mulheres e meninas dos serviços de saúde.",
    href: "https://brasil.unwomen.org/pt-br/stories/noticia/2026/11/briefing-de-imprensa-afeganistao",
  },
];

export const organizations: Resource[] = [
  {
    source: "ONU Mulheres",
    category: "Direitos e igualdade",
    title: "UN Women",
    description: "Acompanha a situação das mulheres afegãs e apoia iniciativas de proteção, participação e autonomia.",
    href: "https://www.unwomen.org/",
  },
  {
    source: "Women for Afghan Women",
    category: "Proteção e acolhimento",
    title: "Women for Afghan Women",
    description: "Serviços de proteção, apoio e acolhimento a mulheres, crianças e famílias afegãs.",
    href: "https://womenforafghanwomen.org/",
  },
  {
    source: "Women for Women International",
    category: "Autonomia e reconstrução",
    title: "Women for Women International",
    description: "Programas de apoio a mulheres em contextos de conflito, com foco em direitos e autonomia.",
    href: "https://www.womenforwomen.org/",
  },
  {
    source: "Femena",
    category: "Defesa de direitos",
    title: "Femena",
    description: "Rede que trabalha pela inclusão, participação e defesa dos direitos de mulheres na região.",
    href: "https://femena.net/",
  },
  {
    source: "Anistia Internacional",
    category: "Monitoramento de direitos",
    title: "Amnesty International",
    description: "Documenta violações de direitos humanos e defende responsabilização e proteção para mulheres e meninas.",
    href: "https://www.amnesty.org/en/location/asia-and-the-pacific/south-asia/afghanistan/",
  },
];
