import { useRef, useLayoutEffect } from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqItems = [
  {
    question: "A Natleaf prescreve Cannabis medicinal?",
    answer:
      "Não. A prescrição e a conduta terapêutica são responsabilidade do médico. A Natleaf atua no suporte documental, regulatório e operacional para a importação.",
  },
  {
    question: "Preciso ter receita médica?",
    answer:
      "Sim. A importação para tratamento de saúde depende de documentação e prescrição médica adequada, conforme as regras aplicáveis.",
  },
  {
    question: "A Natleaf vende produtos de Cannabis?",
    answer:
      "A Natleaf apoia a importação para uso próprio. A equipe esclarece informações sobre os produtos, custos e condições no atendimento, conforme a prescrição e as regras aplicáveis.",
  },
  {
    question: "Quanto tempo leva o processo?",
    answer:
      "O prazo pode variar conforme documentação, análise regulatória, fornecedor, pagamento, envio internacional e liberação logística.",
  },
  {
    question: "Quais informações devem constar na receita?",
    answer:
      "Segundo a Anvisa, a prescrição deve informar o nome do paciente, o nome comercial do produto, a posologia (dose diária), a data, a assinatura, o número de registro e o conselho profissional do prescritor. A equipe da Natleaf ajuda na conferência dos documentos.",
  },
  {
    question: "A autorização da Anvisa tem custo?",
    answer:
      "O serviço de autorização da Anvisa é gratuito para o cidadão. Os custos do produto, do transporte e de eventuais serviços de apoio são separados e devem ser confirmados antes da contratação.",
  },
];

export function FAQSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        const elements = headerRef.current.children;
        gsap.fromTo(
          elements,
          { y: 50, autoAlpha: 0 },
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

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 60, autoAlpha: 0, scale: 0.98 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 82%",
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
      id="faq"
      className="relative py-24 md:py-32 bg-secondary/30 overflow-hidden"
      ref={containerRef}
    >
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-base font-medium text-primary tracking-wide uppercase mb-4 block gsap-hidden">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight mb-4 gsap-hidden">
            Dúvidas sobre a importação? <span className="text-primary">Vamos esclarecer.</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl gsap-hidden">
            Informações baseadas nas orientações oficiais da Anvisa.
          </p>
        </div>

        <div ref={contentRef} className="max-w-3xl mx-auto gsap-hidden">
          <LiquidGlass className="p-6 md:p-8 rounded-3xl">
            <Accordion type="single" collapsible defaultValue="item-0">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="border-border/70 last:border-b-0"
                >
                  <AccordionTrigger className="py-5 text-left text-base md:text-lg font-medium text-foreground hover:text-primary hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </LiquidGlass>
        </div>
      </div>
    </section>
  );
}
