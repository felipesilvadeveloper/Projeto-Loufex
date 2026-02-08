import { motion } from "framer-motion";
import { Layout, Smartphone, Rocket, Search, Code2, Wrench } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Criação de Sites",
    description: "Sites institucionais modernos, rápidos e otimizados para converter visitantes em clientes."
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description: "Páginas de alta conversão focadas em vendas e campanhas de Google Ads e Facebook Ads."
  },
  {
    icon: Smartphone,
    title: "Design Responsivo",
    description: "Layouts que se adaptam perfeitamente a qualquer dispositivo, do celular ao desktop."
  },
  {
    icon: Search,
    title: "Otimização SEO",
    description: "Estratégias para posicionar seu site no topo do Google e atrair tráfego orgânico."
  },
  {
    icon: Code2,
    title: "Performance & Speed",
    description: "Otimização extrema de código para carregamento instantâneo e nota máxima no PageSpeed."
  },
  {
    icon: Wrench,
    title: "Manutenção e Suporte",
    description: "Acompanhamento contínuo, atualizações e segurança para manter seu site sempre no ar."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Nossas Soluções</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Oferecemos um ecossistema completo para a sua presença digital. Do design ao código, cada detalhe importa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:bg-secondary/60 glow-hover group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
