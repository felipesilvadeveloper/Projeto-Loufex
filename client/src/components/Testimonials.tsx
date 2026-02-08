import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ricardo Silva",
    role: "CEO, TechSolutions",
    content: "A Loufex transformou completamente nossa presença online. O novo site não só é lindo, mas aumentou nossa conversão em 150% no primeiro mês.",
    stars: 5
  },
  {
    name: "Amanda Costa",
    role: "Fundadora, Studio Bella",
    content: "Profissionalismo do início ao fim. Entenderam perfeitamente a essência da minha marca e entregaram antes do prazo. Recomendo de olhos fechados!",
    stars: 5
  },
  {
    name: "Carlos Mendes",
    role: "Diretor, Mendes Advocacia",
    content: "Estava receoso em investir em um site novo, mas o retorno foi imediato. O design passa a credibilidade que meu escritório precisava.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">O que dizem nossos clientes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-primary/10" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
                "{t.content}"
              </p>
              
              <div>
                <h4 className="font-bold text-white">{t.name}</h4>
                <p className="text-sm text-primary">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
