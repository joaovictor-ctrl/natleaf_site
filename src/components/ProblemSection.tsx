import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SupportCard = {
  title: string;
  description: string;
  image: string;
  fallback?: string;
};

const supportCards: SupportCard[] = [
  {
    image: "/support-documents-green.webp",
    title: "RDC 660/2022",
    description: "Orientação baseada nas regras de importação para uso próprio.",
  },
  {
    image: "/support-headset-green.webp",
    title: "Atendimento humano",
    description: "Explicação simples, suporte próximo e acolhimento em cada etapa.",
  },
  {
    image: "/support-security-green-v2.webp",
    title: "Dados protegidos",
    description: "Cuidado com documentos e informações sensíveis.",
  },
  {
    image: "/infinity-clean.svg",
    title: "Acompanhamento contínuo",
    description:
      "Monitoramos o pedido, auxiliamos no rastreio e permanecemos disponíveis ao longo de todo o processo.",
  },
];

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        const elements = headerRef.current.children;
        gsap.fromTo(
          elements,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        gsap.fromTo(
          cards,
          { y: 50, autoAlpha: 0, scale: 0.97 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      className="relative py-20 md:py-28 bg-gradient-to-br from-secondary/70 via-secondary/40 to-background overflow-hidden"
      ref={containerRef}
    >
      {/* Logo Natleaf em marca d'água no fundo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <img
          src="/natleaf-logo.webp"
          alt=""
          aria-hidden
          className="w-[110vw] max-w-none h-auto opacity-[0.35]"
        />
      </div>

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        {/* Cabeçalho em duas colunas */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12 mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-foreground leading-[1.08] max-w-3xl gsap-hidden">
            Apoio completo para importar seu tratamento{" "}
            <span className="text-primary">com segurança</span>
          </h2>

          <div className="max-w-md lg:pt-2 space-y-3 gsap-hidden text-black">
            <p className="text-sm md:text-base leading-relaxed">
              A Natleaf apoia pacientes, familiares, médicos e clínicas em todas as etapas administrativas
              da importação de produtos derivados de cannabis medicinal, conforme a{" "}
              <strong className="text-black">RDC 660/2022</strong> da Anvisa.
            </p>
            <p className="text-sm leading-relaxed">
              Com atendimento próximo, linguagem clara e orientação responsável, já ajudamos mais de
              1.000 famílias a organizarem documentos e avançarem com mais segurança.
            </p>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium" style={{ color: "#000" }}>
              +1.000 famílias apoiadas
            </span>
          </div>
        </div>

        {/* Cards em 4 colunas */}
        <div ref={cardsRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportCards.map((card) => (
            <div key={card.title} className="gsap-hidden">
              <div className="group h-full rounded-2xl bg-card p-6 shadow-sm border border-border/70 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="mb-5 h-20 w-20 rounded-full border-2 border-primary/20 bg-white flex items-center justify-center overflow-hidden shadow-sm">
                  <img
                    src={card.image}
                    alt=""
                    className="h-16 w-16 object-contain"
                    loading="lazy"
                    onError={(e) => {
                      if (card.fallback) {
                        e.currentTarget.src = card.fallback;
                        e.currentTarget.onerror = null;
                      }
                    }}
                  />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
