import { useRef, useLayoutEffect, useCallback } from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    image: "/picto-shield.svg",
    title: "Suporte regulatório",
    description:
      "Orientação baseada nas regras de importação para uso próprio, conforme a RDC 660/2022 da Anvisa.",
  },
  {
    image: "/picto-document.svg",
    title: "Suporte documental",
    description:
      "Auxiliamos na conferência e organização dos documentos necessários para dar andamento ao processo.",
  },
  {
    image: "/picto-handshake.svg",
    title: "Acompanhamento próximo",
    description:
      "Monitoramos o pedido, auxiliamos no rastreio e permanecemos disponíveis ao longo de toda a jornada.",
  },
];

export function SolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Content animation (lado esquerdo)
      if (contentRef.current) {
        const elements = contentRef.current.children;
        gsap.fromTo(
          elements,
          { x: -80, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // Cards animation (lado direito) com efeito cascata
      if (cardsRef.current) {
        const cards = cardsRef.current.children;

        gsap.fromTo(
          cards,
          { x: 80, autoAlpha: 0, scale: 0.95 },
          {
            x: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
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

  const handleCardEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const iconContainer = card.querySelector(".solution-icon");

    gsap.to(card, {
      x: 10,
      scale: 1.02,
      duration: 0.4,
      ease: "power2.out",
    });

    if (iconContainer) {
      gsap.to(iconContainer, {
        scale: 1.12,
        duration: 0.4,
        ease: "back.out(2)",
      });
    }
  }, []);

  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const iconContainer = card.querySelector(".solution-icon");

    gsap.to(card, {
      x: 0,
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });

    if (iconContainer) {
      gsap.to(iconContainer, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  }, []);

  return (
    <section
      id="solution"
      className="relative py-24 md:py-32 bg-background overflow-hidden"
      ref={containerRef}
    >
      {/* Background sutil */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <span className="text-base font-medium text-primary tracking-wide uppercase mb-4 block gsap-hidden">
              Como a Natleaf atua
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight mb-6 gsap-hidden">
              Suporte documental e operacional, <span className="text-primary">do início ao fim.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg gsap-hidden">
              <p>
                A Natleaf atua no suporte documental, regulatório e operacional para a importação de
                Cannabis medicinal para uso próprio, com orientação especializada conforme a{" "}
                <strong className="text-foreground">RDC 660/2022</strong>.
              </p>
              <p>
                <strong className="text-foreground">Não prescrevemos e não vendemos produtos de Cannabis.</strong>{" "}
                Nosso papel é ajudar pacientes, famílias, médicos e clínicas a compreenderem o processo e
                organizarem as etapas administrativas com mais clareza e segurança.
              </p>
            </div>
          </div>

          {/* Benefits Cards */}
          <div ref={cardsRef} className="space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="gsap-hidden"
                onMouseEnter={handleCardEnter}
                onMouseLeave={handleCardLeave}
              >
                <LiquidGlass className="group p-6 rounded-2xl hover:border-primary/50 transition-colors duration-300 cursor-pointer">
                  <div className="flex items-start gap-4">
                    {/* Picto */}
                    <div className="solution-icon w-20 h-20 flex-shrink-0 transition-all duration-300">
                      <img
                        src={benefit.image}
                        alt=""
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </LiquidGlass>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
