import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, AlertCircle } from 'lucide-react';

interface FAQProps {
  faqs: {
    question: string;
    answer: string;
  }[];
  seoMode: boolean;
}

export default function FAQ({ faqs, seoMode }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={index} 
            className={`rounded-xl border transition-all overflow-hidden ${
              isOpen 
                ? 'bg-emerald-50/10 border-emerald-200 shadow-sm' 
                : 'bg-white border-gray-150 hover:bg-slate-50'
            }`}
          >
            {/* Header / Question Toggle Button */}
            <button
              id={`faq-toggle-${index}`}
              onClick={() => toggleAccordion(index)}
              className="w-full flex items-center justify-between p-4 text-left font-sans font-bold text-gray-800 text-sm sm:text-base gap-3 select-none cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className={`h-4.5 w-4.5 shrink-0 transition-colors ${isOpen ? 'text-emerald-700' : 'text-gray-400'}`} />
                <span>{faq.question}</span>
              </div>
              <div className="text-gray-400 flex items-center gap-2">
                {seoMode && (
                  <span className="text-[8px] bg-teal-100 text-teal-800 py-0.5 px-1.5 rounded font-mono font-bold shrink-0">
                    JSON-LD Schema
                  </span>
                )}
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </button>

            {/* Answer body */}
            <div 
              className={`transition-all duration-300 ${
                isOpen ? 'max-h-[350px] border-t border-gray-100 p-4 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
              }`}
            >
              <p className="font-serif text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                {faq.answer}
              </p>
              
              {seoMode && (
                <div className="mt-3 bg-teal-50/50 p-2.5 rounded border border-teal-150 text-[10px] font-mono text-teal-800 flex items-center gap-1.5 leading-snug">
                  <AlertCircle className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                  <span>
                    <strong>Estratégia SEO:</strong> Resposta curta direta na primeira linha para fisgar o robô coletor de snippets do Google para buscas de pergunta.
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
