export type Resource = { source: string; category: string; title: string; description: string; href: string };
export const stats = [
 { value: "2,6 milhões", label: "de meninas impedidas de frequentar o ensino secundário desde 2021.", source: "UNESCO e UNICEF · nov. 2026" },
 { value: "100+", label: "decretos que restringem direitos de mulheres e meninas desde 2021.", source: "ONU Mulheres · nov. 2026" },
 { value: "22 milhões", label: "de mulheres e meninas sob risco crescente de perder acesso à saúde.", source: "ONU Mulheres · nov. 2026" },
];
export const timeline = [
 { year: "2021", title: "O Talibã retoma o poder", text: "Em agosto, o Talibã assume novamente o controle do Afeganistão. Restrições à educação, ao trabalho e à participação pública das mulheres se intensificam." },
 { year: "2022", title: "Portas da educação se fecham", text: "Meninas são impedidas de continuar os estudos formais além do sexto ano. Em dezembro, mulheres também são excluídas das universidades." },
 { year: "2024", title: "Restrições ganham força de lei", text: "A Lei de Promoção da Virtude e Prevenção do Vício amplia o controle sobre a vida pública. Novas restrições atingem a formação médica de mulheres." },
 { year: "2026", title: "O apagamento dos nomes é denunciado", text: "Profissionais de saúde relatam instruções verbais em algumas unidades de Balkh para substituir nomes de pacientes por termos como “Bibi”. As autoridades negam a existência de uma ordem oficial." },
];
export const reports: Resource[] = [
 { source: "El País", category: "Reportagem · nov. 2026", title: "Mulheres afegãs relatam apagamento de seus nomes", description: "Reportagem sobre denúncias de substituição de nomes femininos por termos genéricos em contextos de saúde.", href: "https://english.elpais.com/international/2026-11-23/afghan-women-stripped-of-their-names-are-called-granny-or-goat.html" },
 { source: "BBC Afghan", category: "Checagem · dez. 2026", title: "O que se sabe sobre a denúncia?", description: "A apuração não encontrou evidência de uma proibição oficial ou prática generalizada nos serviços consultados.", href: "https://www.bbc.com/news/articles/ckdd1g9135d3o" },
 { source: "Afghanistan International", category: "Atualização · dez. 2026", title: "Relatos de mudanças em receitas médicas", description: "Fontes disseram que nomes reais voltaram a aparecer em receitas de algumas farmácias de Mazar-e-Sharif.", href: "https://www.afintl.com/en/202612078833" },
 { source: "UNESCO e UNICEF", category: "Educação · nov. 2026", title: "Meninas sem acesso ao ensino secundário", description: "Organismos internacionais alertam para a exclusão educacional de meninas e mulheres no Afeganistão.", href: "https://www.unesco.org/en/articles/more-half-primary-school-age-children-afghanistan-outside-formal-education-unesco-and-unicef-warn" },
];
export const organizations: Resource[] = [
 { source: "ONU Mulheres", category: "Direitos e igualdade", title: "UN Women", description: "Acompanha a situação das mulheres afegãs e apoia iniciativas de proteção e participação.", href: "https://www.unwomen.org/" },
 { source: "Women for Afghan Women", category: "Proteção e acolhimento", title: "Women for Afghan Women", description: "Serviços de proteção, apoio e acolhimento a mulheres, crianças e famílias afegãs.", href: "https://womenforafghanwomen.org/" },
 { source: "Women for Women International", category: "Autonomia e reconstrução", title: "Women for Women International", description: "Programas de apoio a mulheres em contextos de conflito, com foco em direitos e autonomia.", href: "https://www.womenforwomen.org/" },
 { source: "Femena", category: "Defesa de direitos", title: "Femena", description: "Rede que trabalha pela inclusão, participação e defesa dos direitos de mulheres na região.", href: "https://femena.net/" },
];
