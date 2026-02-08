import { Link } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
      <div className="w-24 h-24 rounded-full bg-secondary/30 flex items-center justify-center mb-6 animate-bounce">
        <AlertCircle className="w-12 h-12 text-destructive" />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-4">404</h1>
      <h2 className="text-xl md:text-2xl font-semibold mb-6 text-white">Página não encontrada</h2>
      <p className="text-muted-foreground max-w-md mb-8">
        Ops! Parece que você se perdeu no espaço digital. A página que você está procurando não existe ou foi movida.
      </p>

      <Link href="/">
        <a className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          Voltar para o Início
        </a>
      </Link>
    </div>
  );
}
