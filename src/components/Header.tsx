import { Flame, TrendingUp } from 'lucide-react';
import { type IndexRates } from '../types';

interface HeaderProps {
  rates: IndexRates;
}

export default function Header({ 
  rates
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      {/* Top Bar with Fin Ticker */}
      <div className="bg-gray-900 text-[11px] font-mono text-gray-300 py-1.5 px-4 overflow-x-auto select-none scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 whitespace-nowrap">
          <div className="flex items-center gap-1.5 font-sans font-semibold text-amber-500">
            <Flame className="h-3.5 w-3.5 animate-pulse" />
            <span>MERCADO AO VIVO (SIMULADO) :</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1">
              SELIC <span className="text-emerald-400 font-bold">{rates.selic.toFixed(2)}% a.a.</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-1">
              CDI <span className="text-emerald-400 font-bold">{rates.cdi.toFixed(2)}%</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-1">
              IPCA (Acum.) <span className="text-rose-400 font-bold">+{rates.ipca.toFixed(2)}%</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-1">
              IBOVESPA <span className="text-emerald-400 font-bold">{rates.ibovespa.toLocaleString()} pts</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-1">
              IFIX <span className="text-emerald-400 font-bold">{rates.ifix.toLocaleString()} pts</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-1 text-gray-400">
              POUPANÇA <span className="text-orange-300 font-bold">{rates.poupanca.toFixed(2)}% a.a.</span>
            </span>
          </div>
          <div className="text-gray-400 text-[10px] hidden md:block">
            Atualizado em: 2026-05-22 UTC
          </div>
        </div>
      </div>

      {/* Main Brand header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 text-white p-2.5 rounded-lg shadow-md shadow-emerald-500/10 flex items-center justify-center">
            <TrendingUp className="h-6 w-6" id="brand-logo-icon" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans font-black tracking-tight text-xl text-gray-900 sm:text-2xl">
                VALORIZE<span className="text-emerald-600">.</span>
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold py-0.5 px-2 rounded-full uppercase tracking-wider">
                PREMIUM
              </span>
            </div>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
              Portal Sênior de Inteligência Financeira
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
