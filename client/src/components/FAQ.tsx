import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quanto custa para desenvolver um site?",
    answer: "O custo varia conforme a complexidade do projeto (número de páginas, funcionalidades, design). Trabalhamos com orçamentos personalizados para entregar exatamente o que você precisa, sem custos desnecessários. Entre em contato para um orçamento sem compromisso!"
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "Para sites institucionais e landing pages, nosso prazo médio é de 7 a 15 dias úteis após o recebimento de todo o material. Projetos mais complexos podem levar de 20 a 45 dias."
  },
  {
    question: "O site funciona em celulares?",
    answer: "Sim! Todos os nossos projetos são desenvolvidos com a metodologia Mobile First, garantindo que funcionem perfeitamente em smartphones, tablets e desktops."
  },
  {
    question: "Vocês fazem o gerenciamento da hospedagem?",
    answer: "Nós auxiliamos na escolha e configuração da melhor hospedagem para o seu projeto, mas a contratação é feita em seu nome para garantir que você tenha total propriedade sobre o seu site."
  },
  {
    question: "Como funciona o pagamento?",
    answer: "Geralmente trabalhamos com 50% de entrada para início do projeto e 50% na entrega final. Aceitamos Pix, transferência bancária e cartão de crédito."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Perguntas Frequentes</h2>
          <p className="text-muted-foreground text-lg">
            Tire suas dúvidas sobre nosso processo de desenvolvimento.
          </p>
        </div>

        <div className="glass-card p-2 md:p-8 rounded-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-white/5 last:border-0 px-4">
                <AccordionTrigger className="text-left text-lg hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
