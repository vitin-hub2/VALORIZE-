import { 
  FileText, Award, Compass, ExternalLink, Sparkles
} from 'lucide-react';
import { STATIC_ARTICLE } from '../data';
import Calculator from './Calculator';
import FAQ from './FAQ';

export default function SEOArticle() {
  const article = STATIC_ARTICLE;

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 space-y-8 relative">
      
      {/* AdSense Placement 1: Above Title Strategic Note */}
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-center space-y-1 my-2">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-800">
          <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Diretriz de Monetização AdSense (Topo da Página)</span>
        </div>
        <p className="text-[11px] text-gray-600 max-w-lg mx-auto">
          Recomenda-se um bloco vertical ou Leaderboard acima do título principal. Esse posicionamento aproveita o carregamento primário e tem alta retenção.
        </p>
      </div>

      {/* Hero Header */}
      <div className="space-y-4">
        {/* Niche Tag */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-emerald-50 text-emerald-800 text-xs font-bold py-1 px-2.5 rounded border border-emerald-100 uppercase tracking-widest flex items-center gap-1">
            <Compass className="h-3.5 w-3.5" />
            Nicho: Investimentos & Renda Passiva
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-xs font-mono text-gray-500 flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" />
            {article.readingTime}
          </span>
        </div>

        {/* H1 Title */}
        <div>
          <h1 className="font-sans font-extrabold tracking-tight text-gray-900 text-3xl sm:text-4xl md:text-5xl leading-tight">
            {article.title}
          </h1>
        </div>

        {/* Metadata row with Autor CNPI/CFP */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3 border-y border-gray-150 py-4">
          <div className="flex items-center gap-3">
            <img 
              src={article.author.avatar || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200"} 
              alt={article.author.name}
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-full object-cover border border-emerald-100" 
            />
            <div>
              <h4 className="font-sans font-bold text-gray-900 text-sm">{article.author.name}</h4>
              <p className="text-[11px] text-gray-500 leading-none">{article.author.role}</p>
            </div>
          </div>
          <div className="text-[11px] text-gray-400 font-mono text-left sm:text-right">
            <span>Publicado em: <strong>22 de Maio de 2026</strong></span>
            <span className="block mt-0.5">Versão Permanente Evergreen</span>
          </div>
        </div>
      </div>

      {/* EEAT Disclaimer and Warnings */}
      <div className="bg-gray-50 border border-gray-150 text-gray-650 text-xs rounded-xl p-4 leading-relaxed">
        <div className="flex gap-2.5 items-start">
          <Award className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600" />
          <div className="space-y-1">
            <p className="font-serif italic leading-relaxed text-gray-600">
              {article.disclaimer}
            </p>
          </div>
        </div>
      </div>

      {/* Visual Image Banner */}
      <div className="w-full relative rounded-2xl overflow-hidden aspect-[21/9] border border-gray-200 bg-slate-900 shadow-md">
        <img 
          src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1200" 
          alt="Gráfico de Investimentos de R$ 100 Mil Reais" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/45 to-transparent flex flex-col justify-end p-4 sm:p-7">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <h5 className="text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold">
              Estratégia de Alocação de Ativos
            </h5>
          </div>
          <p className="text-white text-sm sm:text-lg font-bold font-sans tracking-tight max-w-xl">
            Como R$ 100 mil transformados em ativos geradores de aluguéis e juros anulam o impacto negativo da inflação em 2026.
          </p>
        </div>
      </div>

      {/* Article Body Sections */}
      <div className="space-y-8 font-serif text-[15.5px] text-gray-800 leading-relaxed max-w-none">
        
        {/* Intro Section */}
        <div>
          <p className="first-letter:text-5xl first-letter:font-black first-letter:text-emerald-700 first-letter:float-left first-letter:mr-2 pt-1 font-serif">
            Se você tem{' '}
            <span className="font-bold italic text-gray-900">
              R$ 100 mil reais na conta
            </span>{' '}
            e está se perguntando qual o caminho ideal sobre{' '}
            <span className="font-bold text-emerald-800">
              como investir 100 mil reais para viver de renda
            </span>
            , a resposta técnica é sim, desde que você use a força implacável dos juros compostos com alocações refinadas. Com taxas de juros robustas no Brasil, deixar dinheiro parado na velha poupança é um grande suicídio para o seu enriquecimento.
          </p>
        </div>

        {/* Rendimento Comparatives Sections */}
        {article.sections.map((sec, idx) => {
          return (
            <div key={sec.id} className="space-y-4">
              {/* Heading H2 */}
              <div id={sec.id}>
                <h2 className="font-sans font-bold text-gray-900 text-2xl tracking-tight leading-snug">
                  {sec.title}
                </h2>
              </div>

              {/* Body prose content */}
              <p className="font-serif text-gray-700 leading-relaxed leading-[1.75]">
                {sec.content}
              </p>

              {/* Render dynamic Highlights / Quote blocks */}
              {sec.highlight && (
                <div className="border-l-4 border-emerald-500 pl-4 py-1 italic bg-emerald-50/30 rounded-r-lg text-gray-700 text-sm font-sans my-4">
                  {sec.highlight}
                </div>
              )}

              {/* Render tables */}
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-gray-150 shadow-sm bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-150">
                        {sec.table.headers.map((hdr, i) => (
                          <th key={i} className="py-3 px-4 font-sans font-bold text-gray-700 tracking-tight uppercase text-[10px]">{hdr}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {sec.table.rows.map((rowArr, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4 font-sans font-bold text-gray-900">{rowArr[0]}</td>
                          <td className="py-3 px-4 font-mono font-semibold text-emerald-600">{rowArr[1]}</td>
                          <td className="py-3 px-4 text-gray-500 font-mono">{rowArr[2]}</td>
                          <td className="py-3 px-4 font-mono font-bold text-gray-900">{rowArr[3]}</td>
                          <td className="py-3 px-4 font-mono font-bold text-emerald-600 bg-emerald-50/20">{rowArr[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Text following table */}
              {sec.contentPostTable && (
                <p className="font-serif text-[14px] text-gray-500 italic mt-2.5">
                  {sec.contentPostTable}
                </p>
              )}

              {/* List bullet points */}
              {sec.list && (
                <div className="space-y-3.5 my-5">
                  <ol className="space-y-3 pl-1">
                    {sec.list.map((item, keyIdx) => {
                      const parts = item.split('**');
                      return (
                        <li key={keyIdx} className="flex gap-3 text-sm sm:text-base font-serif text-gray-700 leading-relaxed">
                          <span className="bg-emerald-100 text-emerald-800 font-sans font-extrabold h-6 w-6 rounded-full flex items-center justify-center text-xs shrink-0">
                            {keyIdx + 1}
                          </span>
                          <span>
                            {parts[1] && <strong className="font-sans font-semibold text-gray-900 block sm:inline">{parts[1]}</strong>}
                            {parts[2] || item}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}

              {sec.contentPostList && (
                <p className="font-serif leading-relaxed text-gray-700 mt-2">
                  {sec.contentPostList}
                </p>
              )}

              {/* AdSense Placement 2: Mid Content Strategic Note */}
              {idx === 1 && (
                <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-center space-y-1 my-5">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-800">
                    <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Diretriz de Monetização AdSense (Meio do Artigo)</span>
                  </div>
                  <p className="text-[11px] text-gray-650 max-w-lg mx-auto">
                    Recomenda-se um bloco "In-Article" nativo integrado às fontes do post. Isso mantém o fluxo natural de leitura ao longo das tabelas comparativas.
                  </p>
                </div>
              )}

              {/* Dynamic Embed: Place the Compound Interest Simulator after section 2 */}
              {idx === 2 && (
                <div className="my-8 scroll-mt-24" id="simulador-embed">
                  <Calculator />
                </div>
              )}
            </div>
          );
        })}

      </div>

      {/* AdSense Placement 3: below simulator Strategic Note */}
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-center space-y-1 my-6">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-800">
          <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Diretriz de Monetização AdSense (Engajamento Calculadora)</span>
        </div>
        <p className="text-[11px] text-gray-650 max-w-lg mx-auto">
          Recomenda-se um bloco de links ou banner responsivo logo após o simulador de investimentos. O leitor engaja com o cálculo e busca as alternativas reais de investimento recomendadas contextualmente.
        </p>
      </div>

      {/* In-Page Internal Link Targets */}
      <h3 className="font-sans font-bold text-gray-950 text-xl border-t border-gray-150 pt-8" id="links-internos">
        Links de Leitura Recomendada e Referência Externa
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Internal Links */}
        <div className="p-4 rounded-xl border bg-slate-50 border-slate-100">
          <div className="flex items-center justify-between">
            <h5 className="font-sans font-bold text-xs text-gray-600 uppercase tracking-widest">Atalhos Internos de Âncora</h5>
          </div>
          <div className="space-y-2 mt-3 text-sm">
            {article.internalLinks.map((lnk, i) => (
              <a 
                key={i} 
                href={lnk.hash} 
                className="text-emerald-700 hover:text-emerald-800 font-semibold hover:underline flex items-center gap-1.5"
              >
                <span>→</span>
                <span>{lnk.text}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Real outbound CVM/Gov references to boost EEAT domain authority rankings */}
        <div className="p-4 rounded-xl border bg-slate-50 border-slate-100">
          <div className="flex items-center justify-between">
            <h5 className="font-sans font-bold text-xs text-blue-600 uppercase tracking-widest">Fontes Oficiais Externas</h5>
          </div>
          <div className="space-y-2.5 mt-3 text-sm">
            {article.externalLinks.map((lnk, i) => (
              <a 
                key={i} 
                href={lnk.url} 
                target="_blank" 
                rel="noreferrer" 
                className="text-gray-700 hover:text-emerald-700 font-semibold flex items-center justify-between border-b border-gray-100 pb-1.5 hover:border-emerald-200 transition-colors"
              >
                <span className="truncate">{lnk.label}</span>
                <ExternalLink className="h-3.5 w-3.5 text-gray-400 font-bold shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="pt-4 border-t border-gray-150">
        <div className="mb-6">
          <h3 className="font-sans font-extrabold text-gray-900 text-2xl tracking-tight">
            Perguntas Frequentes (FAQ) sobre Como Investir 100 Mil Reais
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            As principais dúvidas encontradas no planejador de palavras-chave da Categoria de Finanças do Google.
          </p>
        </div>

        <FAQ faqs={article.faqs} seoMode={false} />
      </div>

      {/* Footer Disclaimer & Auth Cert */}
      <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
        <span className="flex items-center gap-1.5 font-bold text-emerald-600">
          <Award className="h-4 w-4" />
          Conteúdo com Licença Creative Commons 4.0 - Copie Citando Fonte Regulated
        </span>
        <span className="text-gray-400">ID SEO Artigo Permanente: F100K-CDI-2026</span>
      </div>

    </article>
  );
}
