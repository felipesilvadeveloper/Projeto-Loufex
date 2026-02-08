import { Link } from "wouter";
import { Instagram, Linkedin, Github, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 pt-20 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold font-display tracking-tight mb-6 inline-block">
              <span className="text-white">LOUFEX</span>
              <span className="text-primary">.</span>
            </Link>
            <p className="text-muted-foreground mb-6">
              Web Studio focado em criar experiências digitais que geram resultados reais para o seu negócio.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Portfólio</a></li>
              <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Processo</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Serviços</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">Criação de Sites</li>
              <li className="text-muted-foreground">Landing Pages</li>
              <li className="text-muted-foreground">E-commerce</li>
              <li className="text-muted-foreground">Otimização SEO</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">São Paulo, SP</li>
              <li className="text-muted-foreground">contato@loufex.com</li>
              <li className="text-muted-foreground">(11) 99999-9999</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Loufex Web Studio. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
