export const testimonials = [
  {
    "name": "Jorge Namba",
    "image": "/images/clientes/aluno-jorge-namba-250x250.jpg",
    "quote": "O exercício físico sempre fez parte da minha vida. Na Quality encontro profissionais comprometidos, parceiros e preocupados com o desempenho dos alunos. Com a convivência, os colegas tornam-se amigos.",
    "fullQuote": "O exercício físico sempre fez parte da minha vida, posso até dizer que é como acordar e escovar os dentes, não posso ficar sem me movimentar. Sou do grupo dos madugadores, ás 6:30 da manhã já estamos nos mexendo, no início todos em silêncio e com os exercícios começamos a “entrar no ar”.\nJá passei dos sessenta anos e através da atividade física regular, estou livre de remédios para: pressão alta, colesterol, diabetes e depressão. Digo para meus amigos que meu antidepressivo é a esteira.\nLogo que vim morar no Lindóia, coincidiu com a abertura da Quality, por isso posso dizer que eu, junto com a minha colega e amiga Daniela, somos os mais antigos frequentadores da academia, já se vão 22 anos. Não consigo me imaginar fazendo atividade física em outra academia que não a Quality. É o local onde encontro profissionais comprometidos, parceiros e preocupados com o desempenho dos alunos. Os colegas, com a convivência,  tornam-se amigos e ficamos um torcendo pelo melhor desemprenho do  outro.\nO que a Quality tem que as outas academias não tem? É só frequentando para saber.\n\nÉ isso aí, Quality é Quality."
  },
  {
    "name": "Kátia Costa",
    "image": "/images/clientes/aluna-quality-katia-costa-250x250.jpg",
    "quote": "Uma das razões que me motivam a sair do trabalho direto para a academia é o ambiente acolhedor, cercada por uma equipe qualificada e preocupada com o nosso bem-estar.",
    "fullQuote": "Alguns preferem o caminho mais FÁCIL... EU, o mais SAUDÁVEL!!!\nUma das razões que me motivam a sair do trabalho direto para academia, além do gosto que sempre tive pela atividade física é, sem dúvida, o ambiente acolhedor em que sou recebida na Quality Fitness, cercada por uma equipe de profissionais qualificados e preocupados com o nosso bem-estar, sempre!!!"
  },
  {
    "name": "Rubens Xavier",
    "image": "/images/clientes/aluno-quality-rubens-xavier-250x250.jpg",
    "quote": "Aqui encontro cuidado com minha saúde, amizade e um ambiente alegre e relaxante.",
    "fullQuote": "Eu frequento a academia há 22 anos. Aqui encontro cuidado com minha saúde , amizade e um ambiente Alegre e relaxante."
  },
  {
    "name": "Ana Paula Domingues",
    "image": "/images/clientes/aluna-quality-ana-paula-domingues-250x250.jpg",
    "quote": "Nunca fui muito fã de exercícios, mas o ambiente agradável, os professores competentes e a direção focada na satisfação dos alunos mudaram minha opinião.",
    "fullQuote": "Quem me conhece sabe que eu nunca fui muito fã de exercícios e academia. Sempre foi um sacrifício pra mim. Mas essa era a minha vida antes da Quality! Ambiente agradável, professores competentes e amados, e direção focada na inovação e na satisfação dos clientes me fizeram mudar de opinião e de comportamento. Hoje, minhas horas dentro da academia são felizes e de curtição. E eu devo isso à equipe da Quality!"
  },
  {
    "name": "Guilherme Borella",
    "image": "/images/clientes/aluno-guilherme-borella-250x250.jpg",
    "quote": "Muito mais que uma academia, a Quality para mim é um estilo de vida.",
    "fullQuote": "Muito mais que uma academia, a Quality para mim é um estilo de vida."
  }
];

export const eventPhotos = [
  ["acompanhamento-nutricionista-academia-porto-alegre", "Orientação nutricional"],
  ["alunos-academia-quality-porto-alegre", "Alunos da Quality"],
  ["aula-gastronomia-quality-porto-alegre", "Cozinhando com as alunas"],
  ["evento-academia-quality-porto-alegre", "Encontro na Quality"],
  ["evento-gastronomico-nutricionista-academia-porto-alegre", "Gastronomia e nutrição"],
  ["evento-social-academia-porto-alegre", "Convivência e integração"],
  ["grupo-alunos-evento-quality", "Nossa comunidade"],
  ["grupo-nutricionista-academia-quality-porto-alegre", "Alimentação e saúde"],
  ["grupo-pessoas-evento-quality", "Momentos compartilhados"],
  ["mae-filha-quality-academia-porto-alegre", "Quality em família"],
].map(([file, title]) => ({
  title: title ?? "Encontro Quality",
  image: `/images/clientes/${file}.jpg`,
  thumbnail: `/images/clientes/${file}-1024x465-200x200.jpg`,
}));

export const nutritionPillars = [
  { image: "grupo-muleres-treino-funcional-academia-porto-alegre.jpg", title: "Corpo em movimento", text: "Uma rotina de exercícios que desenvolve consciência corporal e prepara você para as atividades do dia a dia." },
  { image: "acompanhamento-nutricional-academia-porto-alegre.jpg", title: "Alimentação possível", text: "Escolhas alimentares adequadas ao seu organismo, à sua rotina e à energia que o treino exige." },
  { image: "mulher-avaliacao-postural-academia-porto-alegre-1.jpg", title: "Cuidado com a saúde", text: "Alimentação equilibrada e atividade física com orientação profissional para apoiar sua saúde e qualidade de vida." },
];
