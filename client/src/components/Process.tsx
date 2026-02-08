import { motion } from "framer-motion";
import { Coffee, PenTool, Code, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: Coffee,
    title: "Briefing",
    description: "Entendemos seu negócio, objetivos e público-alvo em uma reunião inicial."
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Criamos o layout visual (UI/UX) focado na experiência do usuário."
  },
  {
    icon: Code,
    title: "Desenvolvimento",
    description: "Codificamos seu site usando as tecnologias mais modernas do mercado."
  },
  {
    icon: CheckCircle,
    title: "Revisão",
    description: "Testes rigorosos e ajustes finais para garantir perfeição em cada pixel."
  },
  {
    icon: Rocket,
    title: "Lançamento",
    description: "Colocamos seu site no ar e oferecemos suporte contínuo."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-secondary/10 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Nosso Processo</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Metodologia ágil e transparente para entregar resultados excepcionais no menor tempo possível.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-2xl bg-secondary border border-white/10 flex items-center justify-center mb-6 group-hover:border-primary group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300 shadow-lg relative">
                  <step.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-background border border-white/10 flex items-center justify-center text-sm font-bold text-muted-foreground group-hover:text-primary group-hover:border-primary shadow-sm">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
