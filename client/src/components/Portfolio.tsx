import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "FinTech Dashboard",
    description: "Plataforma de gestão financeira para empresas SaaS.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
  },
  {
    title: "E-commerce Premium",
    description: "Loja virtual de roupas de luxo com experiência imersiva.",
    tags: ["Next.js", "Stripe", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
  },
  {
    title: "App de Delivery",
    description: "Landing page para lançamento de aplicativo de entregas.",
    tags: ["Landing Page", "Conversion", "Mobile First"],
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=600&fit=crop"
  },
  {
    title: "Consultoria Jurídica",
    description: "Site institucional sóbrio e elegante para escritório de advocacia.",
    tags: ["Institucional", "SEO", "CMS"],
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&h=600&fit=crop"
  },
  {
    title: "Startup de AI",
    description: "Interface futurista para ferramenta de inteligência artificial.",
    tags: ["AI Integration", "Dark Mode", "WebGL"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=600&fit=crop"
  },
  {
    title: "Real Estate",
    description: "Portal imobiliário com busca avançada e mapas interativos.",
    tags: ["Maps API", "Filtering", "Database"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Projetos Recentes</h2>
            <p className="text-muted-foreground text-lg">
              Confira alguns dos trabalhos que desenvolvemos para clientes que buscam excelência.
            </p>
          </div>
          <button className="hidden md:flex px-6 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors items-center gap-2">
            Ver todos os projetos <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-secondary/30 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
            >
              {/* Image Container with Overlay */}
              <div className="aspect-video overflow-hidden relative">
                {/* Unsplash image description: Modern tech interface screenshot */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {project.description}
                </p>

                <a href="#" className="inline-flex items-center text-sm font-semibold text-white hover:text-primary transition-colors gap-2">
                  Ver projeto <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <button className="px-6 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors inline-flex items-center gap-2">
            Ver todos os projetos <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
