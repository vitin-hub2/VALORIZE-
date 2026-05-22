import { useState } from 'react';
import Header from './components/Header';
import SEOArticle from './components/SEOArticle';
import { type IndexRates } from './types';
import { TrendingUp } from 'lucide-react';

export default function App() {
  // Real-time rates simulated block for a Brazilian fintech feeling
  const [rates] = useState<IndexRates>({
    selic: 10.50,
    cdi: 10.40,
    poupanca: 6.50,
    ibovespa: 126442,
    ifix: 3381,
    ipca: 3.92
  });

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-800 antialiased flex flex-col justify-between">
      
      {/* Premium Header */}
      <Header rates={rates} />

      {/* Main Layout Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <SEOArticle />
      </main>

      {/* Corporate Professional Footer */}
      <footer className="bg-gray-900 text-gray-400 border-t border-gray-850 py-10 px-4 mt-12 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          {/* Column 1: Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <span className="font-sans font-black text-white text-lg tracking-tight">
                VALORIZE<span className="text-emerald-500">.</span>
              </span>
            </div>
            <p className="leading-relaxed text-gray-500">
              Somos um hub educacional e simulador sênior focado na capacitação de produtores de conteúdo de investimentos. Aprenda metodologias científicas de SEO On-Page, monetização do AdSense de alto CPC e validação de sinais EEAT do Google.
            </p>
          </div>

          {/* Column 2: Legal and risk warnings */}
          <div className="space-y-3">
            <h5 className="text-white font-sans font-bold uppercase tracking-widest text-[#9ca3af]">Sobre Finanças</h5>
            <p className="leading-relaxed text-gray-500">
              Negociar ativos financeiros envolve riscos significativos. Rentabilidade passada nunca será sinônimo ou garantia de rentabilidade futura. Este portal funciona estritamente como ferramenta simuladora educacional e informativa para produtores digitais.
            </p>
          </div>

          {/* Column 3: Contact and copyright */}
          <div className="space-y-3 font-mono">
            <h5 className="text-white font-sans font-bold uppercase tracking-widest text-[#9ca3af]">Arquitetura de Sistemas</h5>
            <div className="text-[11px] space-y-1.5 text-gray-500">
              <div>Servidor Host: <span className="text-emerald-500 font-bold">Cloud Run Secure Node</span></div>
              <div>Ambiente de Visualização: <span className="text-emerald-500 font-bold">AI Studio Verified</span></div>
              <div>Framework: <span className="text-gray-400">React 19 + Express</span></div>
            </div>
            <p className="text-[10px] text-gray-650 pt-1">
              © 2026 VALORIZE PORTAL - Desenvolvido em conformidade integral com as exigências EEAT do Escore do Google.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
