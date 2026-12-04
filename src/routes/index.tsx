import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Dumbbell,
  Users,
  Snowflake,
  Clock3,
  Check,
  Menu,
  X,
  MapPin,
  MessageCircle,
  Activity,
  Zap,
  MoveUpRight,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { business, plans, whatsappLink } from "@/lib/fitness";
import gym from "@/assets/gym.jpg.asset.json";
import strength from "@/assets/strength.jpg.asset.json";
import functional from "@/assets/functional.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quality Fitness | Academia e treinamento personalizado em Porto Alegre" },
      {
        name: "description",
        content:
          "Desde 1997, a Quality Fitness transforma a relação das pessoas com o exercício por meio de treinamento personalizado, acompanhamento profissional e cuidado integral com a saúde em Porto Alegre.",
      },
      { property: "og:title", content: "Academia Quality Fitness | Transforme sua rotina" },
      {
        property: "og:description",
        content:
          "Treinamento funcional personalizado, programa de emagrecimento, avaliação física e acompanhamento nutricional na Zona Norte de Porto Alegre.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  ["Início", "inicio"],
  ["Sobre", "sobre"],
  ["Método", "metodo"],
  ["Treinos", "modalidades"],
  ["Serviços", "servicos"],
  ["Estrutura", "estrutura"],
  ["Alunos", "depoimentos"],
  ["Eventos", "eventos"],
  ["Planos", "planos"],
  ["Contato", "localizacao"],
];
const advantages = [
  {
    icon: Dumbbell,
    title: "Método HOPE",
    text: "Um ponto de partida individual: conhecemos seu histórico, seus objetivos e sua rotina para orientar um treino feito para você.",
  },
  {
    icon: Users,
    title: "Avaliação física",
    text: "Medidas, composição corporal, hábitos e objetivos ajudam a construir um caminho coerente com suas necessidades.",
  },
  {
    icon: Snowflake,
    title: "Cuidado integrado",
    text: "Treinamento e orientação nutricional caminham juntos para apoiar uma evolução mais saudável e consistente.",
  },
  {
    icon: Clock3,
    title: "Experiência desde 1997",
    text: "Uma história construída com atenção às pessoas, acompanhamento próximo e incentivo a hábitos mais saudáveis.",
  },
];
const activities = [
  {
    title: "Treinamento funcional",
    category: "MOVIMENTO PARA A VIDA",
    image: "/images/clientes/treinamento-funcional-personalizado-academia-quality-porto-alegre.jpg",
    icon: Activity,
    description: "Exercícios baseados nos movimentos do dia a dia, com foco em mobilidade, força, equilíbrio e condicionamento.",
    detail:
      "O método funcional trabalha movimentos naturais como agachar, empurrar, puxar, girar e carregar. Na Quality, o treino é pensado de forma individualizada para desenvolver capacidades úteis dentro e fora da academia.",
  },
  {
    title: "Programa de emagrecimento",
    category: "PROGRAMA DE 12 SEMANAS",
    image: "/images/clientes/mulher-programa-emagrecimento-academia-quality-1.png",
    icon: Zap,
    description: "Uma proposta que une exercício, avaliação e orientação para construir hábitos mais saudáveis.",
    detail:
      "O programa de 12 semanas parte de uma avaliação física e considera suas necessidades, rotina e objetivos. Treinamento e orientação nutricional são combinados para apoiar uma mudança gradual e sustentável.",
  },
  {
    title: "Acompanhamento nutricional",
    category: "ALIMENTAÇÃO E SAÚDE",
    image: "/images/clientes/acompanhamento-nutricional-academia-porto-alegre.jpg",
    icon: Users,
    description: "Orientação nutricional alinhada ao seu treino, seus hábitos e seus objetivos.",
    detail:
      "A Quality apresenta o acompanhamento nutricional como parte de um cuidado integrado: alimentação e atividade física se complementam, respeitando as necessidades e os objetivos de cada pessoa.",
  },
];

function Logo() {
  return (
    <a href="#inicio" className="brand" aria-label="Quality Fitness, início">
      <img
        className="brand-logo"
        src="/images/clientes/logo-quality-250x250.png"
        alt="Quality Fitness"
        width={52}
        height={52}
      />
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activity, setActivity] = useState<(typeof activities)[number] | null>(null);
  const [photo, setPhoto] = useState<{ image: string; title: string } | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const contact = (message = "Olá! Quero agendar uma aula experimental na Quality Fitness.") => {
    const url = whatsappLink(business.whatsapp, message);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    else setContactOpen(true);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map(([name, id]) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </nav>
          <Button variant="fitness" className="header-cta" onClick={() => contact()}>
            Agendar aula experimental <ArrowUpRight />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação no celular">
            {navigation.map(([name, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {name}
                <ArrowUpRight size={16} />
              </a>
            ))}
            <Button
              variant="fitness"
              onClick={() => {
                setMenuOpen(false);
                contact();
              }}
            >
              Agendar aula experimental <ArrowUpRight />
            </Button>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="hero">
          <img
            className="hero-image"
            src="/images/clientes/equipamentos-academia-funcional-porto-alegre-1.jpg"
            alt="Equipamentos de treinamento funcional da Quality Fitness em Porto Alegre"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="content-width hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" /> DESDE 1997 · TREINAMENTO PERSONALIZADO EM PORTO ALEGRE
            </div>
            <h1>
              MAIS SAÚDE.
              <br />
              MAIS VIDA.
              <br />
              <span>
                MAIS QUALITY.
              </span>
            </h1>
            <p>
              Uma academia com olhar individual para cada pessoa. Treinamento funcional, programa de emagrecimento e acompanhamento profissional para transformar sua relação com o exercício.
            </p>
            <div className="hero-actions">
              <Button variant="fitness" size="lg" onClick={() => contact("Olá! Quero saber como funciona o free pass de 5 dias da Quality Fitness.")}>
                Quero meu free pass <ArrowUpRight />
              </Button>
              <Button variant="fitnessOutline" size="lg" asChild>
                <a href="#planos">
                  Conhecer planos <ArrowRight />
                </a>
              </Button>
            </div>
            <div className="hero-proof">
              <div className="proof-icon">
                <Users size={20} />
              </div>
              <div>
                <strong>Uma história de cuidado com pessoas.</strong>
                <span>Quality Fitness: experiência, acolhimento e evolução desde 1997.</span>
              </div>
            </div>
          </div>
          <div className="hero-side-label">QUALITY FITNESS — SAÚDE EM MOVIMENTO</div>
          <a className="hero-scroll" href="#diferenciais" aria-label="Descobrir a Quality Fitness">
            <ArrowDown size={17} />
            <span>CONTINUE EVOLUINDO</span>
          </a>
          <div className="hero-number">
            01 <span>/ 06</span>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>
            <span>SEU TREINO</span>
            <span className="ticker-star">✳</span>
            <span>SEU RITMO</span>
            <span className="ticker-star">✳</span>
            <span>SUA EVOLUÇÃO</span>
            <span className="ticker-star">✳</span>
            <span>QUALITY FITNESS</span>
            <span className="ticker-star">✳</span>
            <span>SEU TREINO</span>
            <span className="ticker-star">✳</span>
            <span>SEU RITMO</span>
          </div>
        </div>

        <section id="sobre" className="section story-section content-width reveal">
          <div className="story-copy">
            <div className="eyebrow">UMA HISTÓRIA QUE COMEÇOU EM 1997</div>
            <h2>EXERCÍCIO É SOBRE <span>VIVER MELHOR.</span></h2>
            <p>A Quality Fitness nasceu em 1997 como um studio de treinamento personalizado, com uma ideia que continua no centro de tudo: olhar para cada pessoa de forma única e ajudar a construir uma relação mais saudável com o movimento.</p>
            <p>Ao longo dessa trajetória, aprendemos que o desafio nem sempre é saber o que fazer — muitas vezes, é encontrar motivação, orientação e um ambiente acolhedor para seguir em frente. Por isso, nossos programas respeitam a individualidade e acompanham cada etapa da evolução.</p>
            <p>Mais do que oferecer exercícios, queremos fazer parte de uma mudança possível, consistente e que faça sentido na vida real.</p>
            <p>Ana Karine, fundadora da Quality, cresceu cercada pelo esporte. Inspirada pela trajetória do pai como preparador físico, encontrou na natação uma paixão: foi recordista gaúcha e campeã sul-americana master. A disciplina e a determinação aprendidas no esporte ajudaram a moldar a visão que deu origem à Quality.</p>
            <p>Graduada em Educação Física e especialista em Medicina do Esporte pela UFRGS, Ana decidiu em 1997 levar sua experiência a mais pessoas. Seu propósito: mostrar que o exercício pode transformar vidas, inclusive de quem nunca se identificou com academias ou atividades físicas.</p>
            <div className="story-signature"><strong>Quality Fitness</strong><span>Movimento, saúde e cuidado desde 1997.</span></div>
          </div>
          <div className="story-image-wrap">
            <img src="/images/clientes/ana-karine-academia-quality-porto-alegre.png" alt="Ana Karine, fundadora da Quality Fitness" loading="lazy" />
            <div className="story-image-caption"><strong>Ana Karine</strong><span>Fundadora da Quality Fitness</span></div>
            <span className="story-year">1997</span>
          </div>
        </section>

        <section id="diferenciais" className="section content-width reveal">
          <div className="section-heading">
            <div>
              <div className="eyebrow">NOSSO JEITO DE CUIDAR</div>
              <h2>
                ESPECIALISTAS EM <span>PESSOAS.</span>
              </h2>
            </div>
            <p>
              O método HOPE começa entendendo quem você é e o que deseja alcançar.
              <br />
              Seu treino evolui junto com você.
            </p>
          </div>
          <div className="advantages-grid">
            {advantages.map(({ icon: Icon, title, text }, i) => (
              <article className="advantage" key={title}>
                <div className="advantage-top">
                  <Icon />
                  <span>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="metodo" className="section method-section">
          <div className="content-width reveal">
            <div className="method-intro">
              <div>
                <div className="eyebrow">UM CAMINHO PENSADO PARA VOCÊ</div>
                <h2>MÉTODO <span>HOPE.</span></h2>
              </div>
              <p>Uma proposta de acompanhamento que começa com um diagnóstico individual e segue com planejamento, orientação e ajustes ao longo do caminho.</p>
            </div>
            <div className="method-steps">
              <article><span>01</span><div><h3>Conhecer</h3><p>Entender seu histórico de exercícios, objetivos, rotina e aspectos físicos relevantes.</p></div></article>
              <article><span>02</span><div><h3>Planejar</h3><p>Construir uma estratégia personalizada de treinamento e orientação, alinhada ao que você busca.</p></div></article>
              <article><span>03</span><div><h3>Acompanhar</h3><p>Observar sua evolução, rever resultados e adaptar o programa sempre que necessário.</p></div></article>
              <article><span>04</span><div><h3>Evoluir</h3><p>Desenvolver consistência e autonomia para que hábitos saudáveis façam parte da sua vida.</p></div></article>
            </div>
          </div>
        </section>

        <section id="servicos" className="section services-section content-width reveal">
          <div className="section-heading">
            <div><div className="eyebrow">CUIDADO EM CADA DETALHE</div><h2>UM OLHAR <span>COMPLETO.</span></h2></div>
            <p>Além do treino, a trajetória da Quality reúne serviços e experiências que ajudam a olhar para o corpo e para a saúde de forma integrada.</p>
          </div>
          <div className="legacy-services-grid">
            <article><span>01</span><h3>Avaliação física</h3><p>Um ponto de partida para conhecer medidas, composição corporal e informações importantes para orientar o planejamento.</p></article>
            <article><span>02</span><h3>Avaliação postural</h3><p>Um olhar sobre postura, desequilíbrios e padrões de movimento para orientar um treino mais consciente.</p></article>
            <article><span>03</span><h3>Grupo de corrida</h3><p>Treinos pensados para diferentes níveis de prática, com orientação e incentivo para evoluir com segurança.</p></article>
            <article><span>04</span><h3>Treinão e aulas coletivas</h3><p>Atividades em grupo que trazem variedade, energia e convivência para a rotina de exercícios.</p></article>
          </div>
        </section>

        <section id="modalidades" className="section section-muted">
          <div className="content-width reveal">
            <div className="section-heading">
              <div>
                <div className="eyebrow">MOVIMENTO PARA TODOS OS OBJETIVOS</div>
                <h2>
                  SEU RITMO. <span>SUA EVOLUÇÃO.</span>
                </h2>
              </div>
              <p>
                Cada pessoa tem um objetivo e um ponto de partida.
                <br />
                Nossa equipe ajuda você a encontrar o melhor caminho.
              </p>
            </div>
            <div className="activities-grid">
              {activities.map((item, i) => (
                <article className="activity-card" key={item.title}>
                  <div className="activity-image">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className="activity-count">0{i + 1}</span>
                    <item.icon className="activity-icon" />
                  </div>
                  <div className="activity-body">
                    <span className="small-label">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Button
                      variant="link"
                      className="activity-link"
                      onClick={() => setActivity(item)}
                    >
                      Saiba mais <ArrowUpRight />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section legacy-detail-section">
          <div className="content-width reveal">
            <div className="section-heading">
              <div><div className="eyebrow">ENTENDA NOSSA PROPOSTA</div><h2>MOVIMENTO COM <span>PROPÓSITO.</span></h2></div>
              <p>O conteúdo que sempre fez parte da Quality, agora apresentado com uma linguagem mais clara e a identidade visual renovada.</p>
            </div>
            <div className="legacy-detail-grid">
              <article className="legacy-detail-card">
                <img src="/images/clientes/treinamento-funcional-personalizado-academia-quality-porto-alegre.jpg" alt="Treinamento funcional personalizado" loading="lazy" />
                <div><span>01 · TREINAMENTO FUNCIONAL</span><h3>Preparar o corpo para a vida.</h3>
                <p>O treinamento funcional utiliza movimentos naturais do dia a dia — como agachar, empurrar, puxar, girar, carregar e saltar — trabalhados com consciência e intensidade adequadas.</p>
                <p>O objetivo vai além da estética: desenvolver aptidão para as atividades cotidianas, respeitando a rotina e as necessidades de cada pessoa.</p></div>
              </article>
              <article className="legacy-detail-card">
                <img src="/images/clientes/mulher-programa-emagrecimento-academia-quality-1.png" alt="Programa de emagrecimento Quality" loading="lazy" />
                <div><span>02 · PROGRAMA DE 12 SEMANAS</span><h3>Emagrecimento com acompanhamento.</h3>
                <p>O programa começa com uma avaliação individual, considerando composição corporal, histórico, hábitos, condições relevantes e objetivos.</p>
                <p>A partir desse diagnóstico, a equipe organiza o treinamento e as orientações nutricionais para apoiar uma mudança gradual, saudável e sustentável — sem promessas de fórmulas mágicas.</p></div>
              </article>
              <article className="legacy-detail-card">
                <img src="/images/clientes/acompanhamento-nutricional-academia-porto-alegre.jpg" alt="Acompanhamento nutricional" loading="lazy" />
                <div><span>03 · ACOMPANHAMENTO NUTRICIONAL</span><h3>Alimentação e exercício lado a lado.</h3>
                <p>Treino e alimentação precisam conversar. O acompanhamento nutricional ajuda a alinhar escolhas alimentares, energia para a prática de exercícios e objetivos individuais.</p>
                <p>A proposta da Quality é integrar essas frentes em uma rotina possível, com orientação profissional e atenção à saúde como um todo.</p></div>
              </article>
            </div>
            <div className="benefits-panel">
              <div><span className="eyebrow">BENEFÍCIOS DO TREINAMENTO FUNCIONAL</span><h3>Mais capacidade para fazer o que a vida pede.</h3></div>
              <ul>
                <li>Melhora da performance corporal e das habilidades motoras</li>
                <li>Desenvolvimento de força, flexibilidade, resistência e agilidade</li>
                <li>Mais consciência corporal, equilíbrio e coordenação</li>
                <li>Atenção à postura e à qualidade dos movimentos</li>
                <li>Motivação para construir uma rotina ativa e consistente</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="estrutura" className="section content-width reveal">
          <div className="section-heading">
            <div>
              <div className="eyebrow">MAIS DE DUAS DÉCADAS DE EXPERIÊNCIA</div>
              <h2>
                UM AMBIENTE QUE <span>ACOLHE.</span>
              </h2>
            </div>
            <p>
              Desde 1997, a Quality acredita que atividade física precisa fazer sentido para a vida real.
              <br />
              Aqui, cada pessoa importa.
            </p>
          </div>
          <div className="gallery">
            <Button
              variant="ghost"
              className="gallery-photo gallery-main"
              onClick={() => setPhoto({ image: gym.url, title: "Sala de musculação" })}
            >
              <img src={gym.url} alt="Sala de musculação equipada" loading="lazy" />
              <span>
                Sala de musculação
                <MoveUpRight />
              </span>
            </Button>
            <Button
              variant="ghost"
              className="gallery-photo"
              onClick={() => setPhoto({ image: strength.url, title: "Área de pesos livres" })}
            >
              <img src={strength.url} alt="Treino na área de pesos livres" loading="lazy" />
              <span>
                Área de pesos livres
                <MoveUpRight />
              </span>
            </Button>
            <Button
              variant="ghost"
              className="gallery-photo"
              onClick={() => setPhoto({ image: functional.url, title: "Espaço de treinamento" })}
            >
              <img
                src={functional.url}
                alt="Espaço de treinamento e condicionamento"
                loading="lazy"
              />
              <span>
                Treinamento & condicionamento
                <MoveUpRight />
              </span>
            </Button>
          </div>
          <p className="image-note">Registros e imagens de referência da Quality Fitness.</p>
        </section>

        <section id="depoimentos" className="section testimonials-section content-width reveal">
          <div className="section-heading">
            <div><div className="eyebrow">QUEM VIVE A QUALITY</div><h2>HISTÓRIAS DE <span>EVOLUÇÃO.</span></h2></div>
            <p>Uma comunidade construída com movimento, parceria e relações que vão muito além do treino.</p>
          </div>
          <div className="testimonials-grid">
            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>Jorge conta que a atividade física faz parte da sua rotina há décadas e destaca o compromisso dos profissionais, as amizades e o incentivo mútuo entre os alunos.</p>
              <div className="testimonial-person"><img src="/images/clientes/aluno-jorge-namba-250x250.jpg" alt="" loading="lazy" /><span><strong>Jorge Namba</strong><small>Aluno Quality</small></span></div>
            </article>
            <article className="testimonial-card testimonial-featured">
              <div className="testimonial-stars">★★★★★</div>
              <p>Kátia destaca o ambiente acolhedor e a equipe qualificada, que a recebe com atenção e preocupação genuína com seu bem-estar.</p>
              <div className="testimonial-person"><img src="/images/clientes/aluna-quality-katia-costa-250x250.jpg" alt="" loading="lazy" /><span><strong>Kátia Costa</strong><small>Aluna Quality</small></span></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>Ana Paula compartilha que mudou sua relação com a academia: encontrou um ambiente agradável, professores competentes e uma equipe que a motiva.</p>
              <div className="testimonial-person"><img src="/images/clientes/aluna-quality-ana-paula-domingues-250x250.jpg" alt="" loading="lazy" /><span><strong>Ana Paula Domingues</strong><small>Aluna Quality</small></span></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>Rubens frequenta a Quality há mais de duas décadas e destaca o cuidado com a saúde, as amizades e o ambiente alegre e relaxante.</p>
              <div className="testimonial-person"><img src="/images/clientes/aluno-quality-rubens-xavier-250x250.jpg" alt="" loading="lazy" /><span><strong>Rubens Xavier</strong><small>Aluno Quality</small></span></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>Para Guilherme, a Quality é muito mais que uma academia: é um estilo de vida.</p>
              <div className="testimonial-person"><img src="/images/clientes/aluno-guilherme-borella-250x250.jpg" alt="" loading="lazy" /><span><strong>Guilherme Borella</strong><small>Aluno Quality</small></span></div>
            </article>
          </div>
        </section>

        <section id="eventos" className="section events-section">
          <div className="content-width reveal">
            <div className="section-heading">
              <div><div className="eyebrow">CONEXÃO QUE ACONTECE DENTRO E FORA DO TREINO</div><h2>MUITO ALÉM DA <span>ACADEMIA.</span></h2></div>
              <p>Aprender, compartilhar experiências e criar vínculos também faz parte de uma vida mais saudável.</p>
            </div>
            <div className="events-grid">
              <article className="event-card event-main"><img src="/images/clientes/aula-gastronomia-quality-porto-alegre.jpg" alt="Encontro de gastronomia e alimentação saudável" loading="lazy" /><div><span>ALIMENTAÇÃO DE VERDADE</span><h3>Cozinhando com as alunas</h3><p>Um encontro descontraído para vivenciar a alimentação de verdade, trocar experiências e descobrir novos sabores.</p></div></article>
              <article className="event-card"><img src="/images/clientes/evento-academia-quality-porto-alegre.jpg" alt="Evento e integração entre alunos da Quality" loading="lazy" /><div><span>COMUNIDADE</span><h3>Encontros que inspiram</h3><p>Momentos com profissionais e convidados para aprender e se inspirar a cuidar da saúde.</p></div></article>
              <article className="event-card"><img src="/images/clientes/grupo-alunos-evento-quality.jpg" alt="Alunos reunidos em evento da Quality Fitness" loading="lazy" /><div><span>JUNTOS É MELHOR</span><h3>Uma comunidade de verdade</h3><p>Mais convivência, amizade e incentivo para manter o movimento presente na rotina.</p></div></article>
            </div>
          </div>
        </section>

        <section id="planos" className="section section-muted">
          <div className="content-width reveal">
            <div className="section-heading heading-centered">
              <div className="eyebrow">O PRÓXIMO PASSO É SEU</div>
              <h2>
                COMECE COM UM <span>FREE PASS.</span>
              </h2>
              <p>Experimente a Quality por 5 dias e converse com nossa equipe sobre o programa ideal para você.</p>
            </div>
            <div className="plans-grid">
              {plans.map((plan) => (
                <article
                  className={`plan-card ${plan.featured ? "plan-featured" : ""}`}
                  key={plan.name}
                >
                  {plan.featured && (
                    <div className="plan-badge">
                      <Zap size={14} /> MAIS ESCOLHIDO
                    </div>
                  )}
                  <span className="small-label">{plan.label}</span>
                  <h3>{plan.name}</h3>
                  <div className="plan-price">
                    Vamos conversar<span>Consulte valores e condições</span>
                  </div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={17} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.featured ? "fitness" : "fitnessOutline"}
                    size="lg"
                    className="w-full"
                    onClick={() => contact(`Olá! Tenho interesse no Plano ${plan.name}`)}
                  >
                    Quero o plano {plan.name.toLowerCase()} <ArrowUpRight />
                  </Button>
                </article>
              ))}
            </div>
            <div className="plan-footnote">
              <MessageCircle size={16} /> Ainda está em dúvida?{" "}
              <Button
                variant="link"
                onClick={() => contact("Olá! Preciso de ajuda para escolher meu plano.")}
              >
                Fale com a nossa equipe <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="section content-width reveal">
          <div className="visit-grid">
            <div id="horarios">
              <div className="eyebrow">VENHA CONHECER A QUALITY</div>
              <h2>
                SUA SAÚDE MERECE <span>ATENÇÃO.</span>
              </h2>
              <p className="visit-intro">Estamos na Zona Norte de Porto Alegre. Fale com nossa equipe e agende sua visita.</p>
              <div className="hours-list">
                <div>
                  <span>
                    <Clock3 size={16} /> Atendimento
                  </span>
                  <span>
                    {business.appointmentBased ? "Mediante agendamento" : "Consulte os horários"}
                  </span>
                </div>
                <p>Consulte os dias e horários disponíveis com nossa equipe pelo WhatsApp.</p>
              </div>
              <Button variant="fitness" size="lg" onClick={() => contact("Olá! Quero conhecer a Quality Fitness e saber sobre o free pass de 5 dias.")}>
                Quero conhecer a academia <ArrowUpRight />
              </Button>
            </div>
            <div id="localizacao" className="location">
              <div className="map-surface">
                <iframe
                  title="Localização da Quality Fitness no Google Maps"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="location-bottom">
                <div>
                  <MapPin size={18} />
                  <span>
                    <strong>Venha conhecer a Quality</strong>
                    <small>{business.address}</small>
                  </span>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir localização no Google Maps"
                    title="Abrir no Google Maps"
                  >
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="content-width">
            <span className="eyebrow final-eyebrow">QUALITY FITNESS · PORTO ALEGRE</span>
            <h2>
              SUA HISTÓRIA COM O MOVIMENTO
              <br />
              <span>PODE COMEÇAR AQUI.</span>
            </h2>
            <Button variant="fitness" size="lg" onClick={() => contact("Olá! Quero saber mais sobre o free pass de 5 dias da Quality Fitness.")}>
              Experimentar 5 dias grátis <ArrowUpRight />
            </Button>
          </div>
          <span className="cta-watermark" aria-hidden="true">
            QUALITY
          </span>
        </section>
      </main>
      <footer className="site-footer content-width">
        <div className="footer-top">
          <div>
            <Logo />
            <p>Movimento, saúde e bem-estar no seu ritmo.</p>
          </div>
          <nav aria-label="Links do rodapé">
            {navigation.slice(1).map(([name, id]) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <Button variant="ghost" size="icon" asChild>
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Quality Fitness"
                title="@fitnessquality"
              >
                <Instagram />
              </a>
            </Button>
            <Button variant="fitnessOutline" onClick={() => contact()}>
              Fale com a gente <MessageCircle />
            </Button>
          </div>
        </div>
        <div className="footer-address">
          <MapPin size={14} />
          {business.address}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Academia Quality Fitness. Todos os direitos reservados.</span>
          <span>SAÚDE EM MOVIMENTO.</span>
        </div>
      </footer>
      <Button
        variant="whatsapp"
        size="icon"
        className="floating-contact"
        aria-label="Atendimento pelo WhatsApp"
        title="Atendimento pelo WhatsApp"
        onClick={() => contact()}
      >
        <MessageCircle />
      </Button>
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent>
          <DialogTitle>Vamos dar o próximo passo?</DialogTitle>
          <DialogDescription>
            O contato e a localização oficiais da Quality Fitness estarão disponíveis em breve.
            Volte em breve para agendar sua aula ou consultar nossos planos.
          </DialogDescription>
        </DialogContent>
      </Dialog>
      <Dialog
        open={activity !== null}
        onOpenChange={(open) => {
          if (!open) setActivity(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{activity?.title}</DialogTitle>
          <DialogDescription>{activity?.detail}</DialogDescription>
          {activity && <img className="dialog-photo" src={activity.image} alt={activity.title} />}
          <Button
            variant="fitness"
            onClick={() => {
              setActivity(null);
              contact(`Olá! Quero saber mais sobre ${activity?.title ?? "as modalidades"}.`);
            }}
          >
            Quero experimentar <ArrowUpRight />
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog
        open={photo !== null}
        onOpenChange={(open) => {
          if (!open) setPhoto(null);
        }}
      >
        <DialogContent className="gallery-dialog">
          <DialogTitle>{photo?.title}</DialogTitle>
          <DialogDescription>Imagens ilustrativas da experiência de treinamento.</DialogDescription>
          {photo && <img src={photo.image} alt={photo.title} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
