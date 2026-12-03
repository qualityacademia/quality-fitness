import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Dumbbell,
  Users,
  HeartPulse,
  ClipboardCheck,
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
 
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quality Fitness | Movimento, saúde e bem-estar" },
      {
        name: "description",
        content:
          "Treinos personalizados, treinamento funcional e cuidado integral com a saúde. Conheça a Quality Fitness no Jardim Lindóia, Porto Alegre.",
      },
      { property: "og:title", content: "Quality Fitness | Movimento, saúde e bem-estar" },
      {
        property: "og:description",
        content:
          "Um espaço acolhedor para cuidar do corpo, desenvolver movimento e construir hábitos saudáveis no seu ritmo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  ["Início", "inicio"],
  ["Modalidades", "modalidades"],
  ["Estrutura", "estrutura"],
  ["Planos", "planos"],
  ["Horários", "horarios"],
  ["Localização", "localizacao"],
];
const advantages = [
  {
    icon: Activity,
    title: "Movimento com propósito",
    text: "Atividades pensadas para melhorar sua disposição, mobilidade e qualidade de vida.",
  },
  {
    icon: Users,
    title: "Acompanhamento próximo",
    text: "Profissionais qualificados que respeitam sua individualidade e seu momento.",
  },
  {
    icon: HeartPulse,
    title: "Olhar integral para a saúde",
    text: "Corpo, alimentação e bem-estar caminhando juntos na busca por hábitos saudáveis.",
  },
  {
    icon: ClipboardCheck,
    title: "Método HOPE",
    text: "Uma proposta personalizada que considera seu histórico, objetivos, rotina e evolução.",
  },
];
const activities = [
  {
    title: "Musculação",
    category: "FORÇA COM CONSCIÊNCIA",
    image: "/images/clientes/peso-treinamento-funcional-porto-alegre.jpg",
    icon: Dumbbell,
    description: "Desenvolva força e condicionamento com orientação e respeito ao seu ritmo.",
    detail:
      "Treinos orientados e adaptados aos seus objetivos, com atenção à execução dos movimentos e à evolução individual.",
  },
  {
    title: "Treinamento funcional",
    category: "MOVIMENTO NATURAL",
    image: "/images/clientes/grupo-mulheres-academia-porto-alegre.jpg",
    icon: Zap,
    description: "Movimentos que conversam com o seu dia a dia: equilíbrio, mobilidade e disposição.",
    detail:
      "O treinamento funcional trabalha movimentos naturais do corpo, combinando força, flexibilidade, resistência, agilidade e consciência corporal. A proposta é melhorar sua aptidão para as atividades cotidianas.",
  },
  {
    title: "Cuidado integral",
    category: "SAÚDE E INDIVIDUALIDADE",
    image: "/images/clientes/mulher-avaliacao-postural-academia-porto-alegre-1.jpg",
    icon: HeartPulse,
    description: "Avaliação física, atenção postural e orientação para cuidar de você por inteiro.",
    detail:
      "A Quality reúne avaliação física e postural, acompanhamento nutricional e orientação profissional para que o cuidado com a saúde considere suas necessidades e seus objetivos.",
  },
];

function Logo() {
  return (
    <a href="#inicio" className="brand" aria-label="Quality Fitness, início">
      <span className="brand-mark">
        Q<span />
      </span>
      <span className="brand-name">
        QUALITY<span>FITNESS</span>
      </span>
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
            src="/images/clientes/academia-quality-fistness-porto-alegre.jpg"
            alt="Espaço da Quality Fitness em Porto Alegre"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="content-width hero-content">
            <div className="eyebrow">
              <span className="status-dot" /> UM ESPAÇO PARA CUIDAR DE VOCÊ
            </div>
            <h1>
              Movimento
              <br />
              que faz bem.
              <br />
              <span>
                Saúde para
                <br />
                a vida.
              </span>
            </h1>
            <p>
              Treinos personalizados, cuidado próximo e um ambiente acolhedor para cultivar saúde,
              equilíbrio e bem-estar no seu ritmo.
            </p>
            <div className="hero-actions">
              <Button variant="fitness" size="lg" onClick={() => contact()}>
                Agendar uma visita <ArrowUpRight />
              </Button>
              <Button variant="fitnessOutline" size="lg" asChild>
                <a href="#planos">
                  Conhecer a Quality <ArrowRight />
                </a>
              </Button>
            </div>
            <div className="hero-proof">
              <div className="proof-icon">
                <Users size={20} />
              </div>
              <div>
                <strong>Seu corpo merece cuidado e atenção.</strong>
                <span>Um passo de cada vez, no seu ritmo.</span>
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
            <span>MOVIMENTO</span>
            <span className="ticker-star">✳</span>
            <span>EQUILÍBRIO</span>
            <span className="ticker-star">✳</span>
            <span>BEM-ESTAR</span>
            <span className="ticker-star">✳</span>
            <span>QUALITY FITNESS</span>
            <span className="ticker-star">✳</span>
            <span>SAÚDE</span>
            <span className="ticker-star">✳</span>
            <span>NO SEU RITMO</span>
          </div>
        </div>

        <section id="diferenciais" className="section content-width reveal">
          <div className="section-heading">
            <div>
              <div className="eyebrow">CUIDADO QUE RESPEITA SUA INDIVIDUALIDADE</div>
              <h2>
                Mais saúde em <span>cada movimento.</span>
              </h2>
            </div>
            <p>
              Um olhar atento para suas necessidades.
              <br />
              Apoio para construir hábitos que permanecem.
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

        <section id="modalidades" className="section section-muted">
          <div className="content-width reveal">
            <div className="section-heading">
              <div>
                <div className="eyebrow">DESCUBRA O QUE FAZ BEM PARA VOCÊ</div>
                <h2>
                  Seu movimento, <span>seu caminho.</span>
                </h2>
              </div>
              <p>
                Diferentes formas de cuidar do corpo.
                <br />
                Sempre respeitando sua individualidade.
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

        <section id="estrutura" className="section content-width reveal">
          <div className="section-heading">
            <div>
              <div className="eyebrow">UM AMBIENTE PARA SE SENTIR BEM</div>
              <h2>
                Um espaço que <span>acolhe.</span>
              </h2>
            </div>
            <p>
              Conheça um pouco do espaço, das pessoas
              <br />
              e das atividades da Quality.
            </p>
          </div>
          <div className="gallery">
            <Button
              variant="ghost"
              className="gallery-photo gallery-main"
              onClick={() => setPhoto({ image: "/images/clientes/academia-quality-fistness-porto-alegre.jpg", title: "Espaço Quality Fitness" })}
            >
              <img src="/images/clientes/academia-quality-fistness-porto-alegre.jpg" alt="Espaço da Quality Fitness" loading="lazy" />
              <span>
                Nosso espaço
                <MoveUpRight />
              </span>
            </Button>
            <Button
              variant="ghost"
              className="gallery-photo"
              onClick={() => setPhoto({ image: "/images/clientes/grupo-mulheres-academia-porto-alegre.jpg", title: "Treinamento em grupo" })}
            >
              <img src="/images/clientes/grupo-mulheres-academia-porto-alegre.jpg" alt="Alunas em atividade na Quality Fitness" loading="lazy" />
              <span>
                Movimento em grupo
                <MoveUpRight />
              </span>
            </Button>
            <Button
              variant="ghost"
              className="gallery-photo"
              onClick={() => setPhoto({ image: "/images/clientes/mulher-avaliacao-postural-academia-porto-alegre-1.jpg", title: "Avaliação postural" })}
            >
              <img
                src="/images/clientes/mulher-avaliacao-postural-academia-porto-alegre-1.jpg"
                alt="Avaliação postural na Quality Fitness"
                loading="lazy"
              />
              <span>
                Avaliação e cuidado individual
                <MoveUpRight />
              </span>
            </Button>
          </div>
          <p className="image-note">Registros das atividades e do espaço da Quality Fitness.</p>
        </section>

        <section id="planos" className="section section-muted">
          <div className="content-width reveal">
            <div className="section-heading heading-centered">
              <div className="eyebrow">UM CUIDADO QUE CABE NA SUA ROTINA</div>
              <h2>
                Encontre seu <span>plano.</span>
              </h2>
              <p>Vamos conversar e encontrar a melhor forma de começar.</p>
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
              <div className="eyebrow">VAMOS CONVERSAR?</div>
              <h2>
                Seu próximo passo <span>começa aqui.</span>
              </h2>
              <p className="visit-intro">Tire suas dúvidas e conheça a Quality de perto.</p>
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
              <Button variant="fitness" size="lg" onClick={() => contact()}>
                Agendar minha aula experimental <ArrowUpRight />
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
            <span className="eyebrow">CUIDAR DE VOCÊ É UM BOM COMEÇO</span>
            <h2>
              Mais equilíbrio.
              <br />
              <span>Mais qualidade de vida.</span>
            </h2>
            <Button variant="fitness" size="lg" onClick={() => contact()}>
              Conheça a Quality <ArrowUpRight />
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
            Fale com nossa equipe para conhecer as atividades, consultar horários e encontrar a melhor forma de começar.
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
          <DialogDescription>Um pouco do espaço e das atividades da Quality Fitness.</DialogDescription>
          {photo && <img src={photo.image} alt={photo.title} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
