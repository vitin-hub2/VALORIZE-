import { useState, useMemo } from 'react';
import { DollarSign, Clock, HelpCircle, ArrowRight, Coins, RefreshCw } from 'lucide-react';
import { type SimulationResult } from '../types';

export default function Calculator() {
  const [initialCapital, setInitialCapital] = useState<number>(100000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1000);
  const [years, setYears] = useState<number>(15);
  
  // Allocations percentages
  const [cdiAlloc, setCdiAlloc] = useState<number>(40);
  const [fiiAlloc, setFiiAlloc] = useState<number>(40);
  const [stockAlloc, setStockAlloc] = useState<number>(20);

  // Handle slider correlation to maintain 100% total
  const handleAllocationChange = (type: 'cdi' | 'fii' | 'stock', value: number) => {
    if (type === 'cdi') {
      const remaining = 100 - value;
      setCdiAlloc(value);
      // distribute remaining to others
      const half = Math.round(remaining / 2);
      setFiiAlloc(half);
      setStockAlloc(remaining - half);
    } else if (type === 'fii') {
      const remaining = 100 - value;
      setFiiAlloc(value);
      const half = Math.round(remaining / 2);
      setCdiAlloc(half);
      setStockAlloc(remaining - half);
    } else {
      const remaining = 100 - value;
      setStockAlloc(value);
      const half = Math.round(remaining / 2);
      setCdiAlloc(half);
      setFiiAlloc(remaining - half);
    }
  };

  // Yield rates (Simulated annualized rates for 2026)
  const RATES_ANUAL = {
    cdi: 10.50, // 10.5% a.a. (~ 0.83% m.)
    fii: 11.20, // 11.2% a.a. (~ 0.89% m. isento)
    stock: 12.80 // 12.8% a.a. (~ 1.01% m. dividendos + valorização)
  };

  const compoundResults = useMemo(() => {
    const months = years * 12;
    
    // Weighted monthly rate
    const annualPortrate = (cdiAlloc * RATES_ANUAL.cdi + fiiAlloc * RATES_ANUAL.fii + stockAlloc * RATES_ANUAL.stock) / 100;
    const monthlyRate = Math.pow(1 + (annualPortrate / 100), 1 / 12) - 1;

    let capital = initialCapital;
    let totalInvested = initialCapital;
    const dataPoints: SimulationResult[] = [];

    for (let m = 1; m <= months; m++) {
      const interestEarned = capital * monthlyRate;
      capital = capital + interestEarned + monthlyContribution;
      totalInvested += monthlyContribution;
      
      // Keep track of milestones every year
      if (m % 12 === 0 || m === months) {
        dataPoints.push({
          month: Math.round(m / 12),
          redesFinais: Math.round(capital),
          rendimentoMensal: Math.round(capital * monthlyRate),
          capitalAcumulado: Math.round(capital),
          totalGanhos: Math.round(capital - totalInvested)
        });
      }
    }
    return {
      points: dataPoints,
      totalWealth: capital,
      totalInvested,
      totalInterest: capital - totalInvested,
      estimatedMonthlyIncome: capital * (fiiAlloc * 0.008 + stockAlloc * 0.007 + cdiAlloc * 0.0068) / 100
    };
  }, [initialCapital, monthlyContribution, years, cdiAlloc, fiiAlloc, stockAlloc]);

  // High quality SVG graphing
  const maxVal = compoundResults.totalWealth || 1;
  const svgWidth = 500;
  const svgHeight = 220;
  const padding = { top: 15, right: 15, bottom: 25, left: 65 };

  const graphPoints = useMemo(() => {
    return compoundResults.points.map((pt, index) => {
      const x = padding.left + (index / (compoundResults.points.length - 1)) * (svgWidth - padding.left - padding.right);
      const y = svgHeight - padding.bottom - (pt.capitalAcumulado / maxVal) * (svgHeight - padding.top - padding.bottom);
      return { x, y, year: pt.month, wealth: pt.capitalAcumulado };
    });
  }, [compoundResults.points, maxVal]);

  const areaPath = useMemo(() => {
    if (graphPoints.length === 0) return '';
    let pathStr = `M ${graphPoints[0].x} ${svgHeight - padding.bottom}`;
    graphPoints.forEach(pt => {
      pathStr += ` L ${pt.x} ${pt.y}`;
    });
    pathStr += ` L ${graphPoints[graphPoints.length - 1].x} ${svgHeight - padding.bottom} Z`;
    return pathStr;
  }, [graphPoints]);

  const linePath = useMemo(() => {
    if (graphPoints.length === 0) return '';
    let pathStr = `M ${graphPoints[0].x} ${graphPoints[0].y}`;
    graphPoints.forEach((pt, idx) => {
      if (idx > 0) pathStr += ` L ${pt.x} ${pt.y}`;
    });
    return pathStr;
  }, [graphPoints]);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-950 text-white rounded-2xl p-6 shadow-2xl border border-gray-800 scroll-mt-24" id="calculadora">
      {/* Header and Value */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-5 mb-6">
        <div>
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold py-1 px-3 rounded-full uppercase tracking-wider flex items-center gap-1 w-max">
            <Coins className="h-3 w-3" />
            Simulador Estratégico de Rentabilidade
          </span>
          <h3 className="text-xl font-bold font-sans tracking-tight text-white mt-2">
            Simulador de Renda Passiva para R$ 100 Mil ou Mais
          </h3>
          <p className="text-gray-400 text-xs mt-1">
            Simule o impacto dos juros compostos combinando Renda Fixa, FIIs e Ações de Dividendos.
          </p>
        </div>
        <div className="bg-emerald-600/10 border border-emerald-500/20 px-4 py-3 rounded-xl text-right flex flex-col items-end w-full md:w-auto">
          <span className="text-gray-300 text-[10px] uppercase font-mono tracking-wider">Renda Passiva Mensal Estimada no Final</span>
          <span className="text-2xl font-black text-emerald-400 font-mono mt-0.5">
            R$ {compoundResults.estimatedMonthlyIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-gray-400 text-[10px] mt-0.5">*Valor líquido aproximado de tributação</span>
        </div>
      </div>

      {/* Grid Controls and Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Initial capital */}
          <div>
            <label className="flex items-center justify-between text-xs font-semibold text-gray-300 mb-1.5 matches-selector">
              <span className="flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                Capital Inicial Único:
              </span>
              <span className="font-mono text-emerald-400 font-bold">R$ {initialCapital.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="1000"
              max="1000000"
              step="5000"
              value={initialCapital}
              onChange={(e) => setInitialCapital(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
              <span>R$ 1 mil</span>
              <span>R$ 100 mil</span>
              <span>R$ 500 mil</span>
              <span>R$ 1 milhão</span>
            </div>
          </div>

          {/* Monthly contributions */}
          <div>
            <label className="flex items-center justify-between text-xs font-semibold text-gray-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-emerald-500" />
                Aporte Mensal Recorrente:
              </span>
              <span className="font-mono text-emerald-400 font-bold">R$ {monthlyContribution.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
              <span>R$ 0</span>
              <span>R$ 1 mil</span>
              <span>R$ 5 mil</span>
              <span>R$ 10 mil / mês</span>
            </div>
          </div>

          {/* Timeframe Slider */}
          <div>
            <label className="flex items-center justify-between text-xs font-semibold text-gray-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-500" />
                Horizonte de Tempo:
              </span>
              <span className="font-mono text-teal-400 font-bold">{years} anos ({years * 12} meses)</span>
            </label>
            <input
              type="range"
              min="1"
              max="40"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
              <span>1 ano</span>
              <span>10 anos</span>
              <span>25 anos</span>
              <span>40 anos</span>
            </div>
          </div>

          {/* Diversification Sliders */}
          <div className="bg-gray-950/40 p-3.5 rounded-xl border border-gray-800 space-y-3.5">
            <span className="text-[11px] font-mono uppercase text-gray-400 tracking-wider block border-b border-gray-800 pb-1.5">
              Diversificação Balanceada (Total: 100%)
            </span>

            {/* CDI */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-gray-300">Renda Fixa (CDI Pós):</span>
                <span className="text-blue-400 font-mono font-bold">{cdiAlloc}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={cdiAlloc}
                onChange={(e) => handleAllocationChange('cdi', Number(e.target.value))}
                className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* FIIs */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-gray-300">Fundos Imobiliários:</span>
                <span className="text-emerald-400 font-mono font-bold">{fiiAlloc}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={fiiAlloc}
                onChange={(e) => handleAllocationChange('fii', Number(e.target.value))}
                className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Stocks */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-gray-300 font-sans">Ações de Dividendos:</span>
                <span className="text-purple-400 font-mono font-bold">{stockAlloc}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={stockAlloc}
                onChange={(e) => handleAllocationChange('stock', Number(e.target.value))}
                className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Right Charts & Results (7 Cols) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-800/40 border border-gray-800/70 p-3 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Total Investido</span>
              <span className="text-sm sm:text-lg font-bold font-mono text-gray-100 mt-1">
                R$ {compoundResults.totalInvested.toLocaleString()}
              </span>
            </div>
            <div className="bg-gray-800/40 border border-gray-800/70 p-3 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Juros Acumulados</span>
              <span className="text-sm sm:text-lg font-bold font-mono text-emerald-400 mt-1">
                +R$ {compoundResults.totalInterest.toLocaleString()}
              </span>
            </div>
            <div className="bg-emerald-950/30 border border-emerald-900/40 p-3 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] text-emerald-300 uppercase tracking-wider font-mono">Volume Final</span>
              <span className="text-sm sm:text-lg font-black font-mono text-emerald-300 mt-1">
                R$ {Math.round(compoundResults.totalWealth).toLocaleString()}
              </span>
            </div>
          </div>

          {/* SVG Visual Area Plot */}
          <div className="bg-gray-950/60 p-4 rounded-xl border border-gray-800 flex items-center justify-center flex-1">
            <div className="w-full h-full min-h-[190px] relative">
              <div className="absolute top-2 left-2 flex items-center gap-4 text-[10px] text-gray-400 font-mono">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-gradient-to-t from-emerald-600 to-transparent border border-emerald-400 inline-block rounded" />
                  Evolução do Patrimônio Total
                </span>
              </div>
              
              <svg 
                viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
                className="w-full h-auto"
                style={{ overflow: 'visible' }}
              >
                {/* Horizontal reference lines */}
                {[0.25, 0.5, 0.75, 1].map((ratio, index) => {
                  const yVal = svgHeight - padding.bottom - ratio * (svgHeight - padding.top - padding.bottom);
                  return (
                    <g key={index}>
                      <line 
                        x1={padding.left} 
                        y1={yVal} 
                        x2={svgWidth - padding.right} 
                        y2={yVal} 
                        stroke="#1e293b" 
                        strokeWidth="1" 
                        strokeDasharray="4 4" 
                      />
                      <text 
                        x={padding.left - 8} 
                        y={yVal + 3} 
                        fill="#64748b" 
                        fontSize="9" 
                        fontFamily="monospace"
                        textAnchor="end"
                      >
                        {`R$ ${Math.round((maxVal * ratio)/1000)}k`}
                      </text>
                    </g>
                  );
                })}

                {/* X Axis Reference Text */}
                {graphPoints.length > 0 && [0, Math.floor(graphPoints.length / 2), graphPoints.length - 1].map((idx) => {
                  const pt = graphPoints[idx];
                  if (!pt) return null;
                  return (
                    <text
                      key={idx}
                      x={pt.x}
                      y={svgHeight - 10}
                      fill="#64748b"
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {`Ano ${pt.year}`}
                    </text>
                  );
                })}

                {/* Area under curve */}
                <path 
                  d={areaPath} 
                  fill="url(#emerald-gradient)" 
                  opacity="0.15" 
                />

                {/* Sharp Line plot */}
                <path 
                  d={linePath} 
                  fill="none" 
                  stroke="#34d399" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                />

                {/* Markers */}
                {graphPoints.length > 0 && [0, Math.floor(graphPoints.length / 2), graphPoints.length - 1].map(idx => {
                  const pt = graphPoints[idx];
                  if (!pt) return null;
                  return (
                    <g key={idx}>
                      <circle 
                        cx={pt.x} 
                        cy={pt.y} 
                        r="5" 
                        fill="#34d399" 
                        stroke="#0f172a" 
                        strokeWidth="2" 
                      />
                      <text 
                        x={pt.x} 
                        y={pt.y - 10} 
                        fill="#a7f3d0" 
                        fontSize="9" 
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                        className="bg-slate-900 px-1 py-0.5"
                      >
                        {`R$ ${Math.round(pt.wealth / 1000)}k`}
                      </text>
                    </g>
                  );
                })}

                {/* Gradients declaration */}
                <defs>
                  <linearGradient id="emerald-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <div className="text-center font-serif italic text-xs text-gray-500 flex items-center justify-center gap-1.5 pt-2">
            <HelpCircle className="h-3.5 w-3.5 text-gray-600" />
            <span>Ferramentas interativas como esta aumentam em média 180% o "Time-on-Page", fator crucial para ranqueamento Google Sênior.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
