export const interests = ["Ingresso e avaliação", "Locais e horários", "Zenith Lab", "Parcerias", "Privacidade"];
export const ageGroups = ["Até 7 anos", "8 a 10 anos", "11 a 13 anos", "14 a 17 anos", "Não se aplica"];
export const nav = [["O Zenith","/o-zenith"],["Formação","/formacao"],["Evolução","/evolucao"],["Zenith Lab","/zenith-lab"],["Contato","/contato"]];
export const defaults = {
  locales:"A equipe orienta as famílias sobre quadras, horários e vagas disponíveis em Recife, de acordo com a fase do atleta.",
  familyUrl:"", whatsapp:"", offer:"", campaignEnd:"",
  physio:"Anderson Oliveira", nutrition:"João Gilberto", psychology:"Gleice de Paula",
  registration:"CRP 02/29998", review:"14/11/2026",
  schedule:"A equipe informa as ações e os atendimentos disponíveis conforme o calendário de cada área.",
  updateTitle:"", updateText:"", updateImage:""
};
export type Settings = typeof defaults;
export const faq = [
  ["Como meu filho pode entrar no Zenith?", "O responsável conversa com a equipe para verificar turmas e disponibilidade. A comissão orienta a avaliação de ingresso. O início habitual é na Base Zenith."],
  ["Qual é a diferença entre Base e Águia?", "A Base consolida fundamentos, hábitos e leitura de jogo. Na Águia, o atleta assume desafios competitivos compatíveis com sua evolução. A comissão pode ajustar a trilha nos dois sentidos e explica a decisão à família."],
  ["Preciso pagar mais para entrar na Águia?", "A comissão define a trilha por critérios técnicos e formativos. Mensalidades, consultas e planos adicionais não dão acesso à Águia nem influenciam a avaliação."],
  ["Atletas da Base também competem?", "Sim. As duas trilhas participam de experiências competitivas conforme a fase do atleta e o planejamento. A comissão define convocações, posições e tempo de jogo para cada atividade."],
  ["Como a família acompanha a evolução?", "A comissão observa o atleta nos treinos e jogos, revê as metas por ciclo e conversa com a família sobre o que evoluiu e o que vem a seguir."],
  ["O que o Zenith Lab inclui na mensalidade?", "As ações coletivas de fisioterapia, nutrição e psicologia integram a mensalidade regular conforme o calendário. Atendimentos individuais opcionais têm agenda e condições próprias."],
  ["E se o atleta se machucar em treino ou jogo do clube?", "O Zenith fornece o tratamento fisioterapêutico para lesões ocorridas em treino ou jogo a serviço do clube, independentemente de plano individual. A equipe orienta a família. A fisioterapia não substitui assistência médica, exames ou outros cuidados necessários."],
  ["O espaço do Lab já está funcionando?", "O espaço de 35 m² está em implantação. A equipe informa as atividades e os atendimentos já disponíveis."],
  ["O Lab atende atletas de outros clubes?", "Nesta fase, o projeto é dedicado aos atletas Zenith. A abertura de atendimentos externos será avaliada futuramente."]
];
export const cycle = [
  ["Técnica","Domínio da bola, passe e execução dos fundamentos em situações reais."],
  ["Tática","Leitura dos espaços, posicionamento e entendimento do jogo coletivo."],
  ["Física","Evolução funcional observada no contexto da idade e da maturação."],
  ["Humana","Compromisso, respeito e resposta às orientações da equipe."],
  ["Decisão","Escolhas com e sem a bola e adaptação quando o jogo muda."],
  ["Equipe","Comunicação, cooperação e contribuição para o grupo."]
];
export const methods = [
  ["Momento Zenith","O primeiro treino da semana começa com uma conversa curta. Um tema, como respeito, ganha um exemplo que os atletas podem reconhecer em quadra."],
  ["Durante o treino","Os treinadores retomam o tema enquanto a bola rola. Ouvir uma correção, apoiar um colega e tentar outra vez fazem parte da prática."],
  ["Na devolutiva","A comissão reúne observações, conversa com o atleta e combina uma meta possível para o próximo ciclo."],
  ["Em casa","Mensagens e encontros aproximam os responsáveis do treino. A família reforça os combinados e acolhe os desafios de cada fase."]
];
export const partners = [
  ["Açaville","Patrocinador oficial"],
  ["Jota Marketing Esportivo","Marketing esportivo"]
];
export const contentCards = [
  ["Hidratação no treino","Como manter o corpo preparado antes, durante e depois da atividade física. Orientações do departamento de nutrição para atletas em fase de desenvolvimento.","hidratacao-zenith"],
  ["Momento Zenith","Toda semana, o primeiro treino começa com uma conversa. Um tema como respeito, coragem ou cooperação ganha um exemplo que os atletas podem reconhecer em quadra.","momento-zenith"],
  ["O papel da família","A formação do atleta continua em casa. Escutar antes de avaliar, reconhecer o coletivo e levar uma meta para o próximo treino são atitudes que fortalecem o percurso.","atletas-zenith"]
];
export const pageInfo: Record<string,[string,string]> = {
  "o-zenith":["O Zenith","Um clube de formação humana e esportiva em Recife."],
  formacao:["Formação","Futsal, formação humana e os percursos Base Zenith e Águia Zenith."],
  evolucao:["Evolução","Como a comissão acompanha o desenvolvimento de cada atleta."],
  "zenith-lab":["Zenith Lab","Cuidado integrado em fisioterapia, nutrição e psicologia."],
  contato:["Locais e contato","Converse com a equipe sobre ingresso, turmas e o Zenith Lab."],
  familia:["Área da família","Informações sobre a área de acompanhamento das famílias."],
  privacidade:["Privacidade","Como o Zenith trata os dados enviados pelo formulário de contato."],
  conteudos:["Conteúdos","Orientações para a família e notícias do clube."]
};
