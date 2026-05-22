import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const app = express();

app.use(express.json());

// Lazy-loaded GenAI Client
let ai: any = null;

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// API endpoint for SEO AI advice/outline generation
app.post('/api/seo-generate', async (req, res) => {
  const { niche, subniche, keyword } = req.body;
  
  if (!niche || !subniche || !keyword) {
    return res.status(400).json({ error: 'Faltam parâmetros obrigatórios de busca.' });
  }

  const aiClient = getAiClient();

  if (!aiClient) {
    // Elegant fallback data when no custom API Key is configured yet, so user gets a premium experience immediately!
    return res.json({
      fallback: true,
      title: `Guia Definitivo: ${keyword} - Como Começar e Dominar em 2026`,
      metaDescription: `Descubra tudo sobre ${keyword} no subniche ${subniche}. Veja o passo a passo completo, simulações reais e as melhores estratégias de SEO financeiro aprovadas por especialistas de EEAT.`,
      slug: keyword.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      primaryKeyword: keyword,
      secondaryKeywords: [
        `${keyword} vale a pena`,
        `como lucrar com ${keyword}`,
        `melhores estratégias ${keyword} 2026`,
        `${subniche} rentabilidade`,
        `juros compostos ${subniche}`
      ],
      outline: [
        {
          heading: `H1: O Guia Absoluto sobre ${keyword}`,
          content: `Introdução otimizada com a palavra-chave principal '${keyword}' no primeiro parágrafo para reter o leitor com dados relevantes.`
        },
        {
          heading: `H2: O que é ${subniche} e por que é vital hoje?`,
          content: `Seção didática explicando conceitos primários e gerando autoridade (EEAT) imediata no tema de ${niche}.`
        },
        {
          heading: `H2: Como começar com apenas R$ 100 em ${keyword}?`,
          content: `Passo a passo acionável com lista organizada de corretoras recomendadas e passo a passo em formato de lista ordenada para Featured Snippet.`
        },
        {
          heading: `H3: Simulador de Rentabilidade Real e Juros Compostos`,
          content: `Incentivo ao uso do simulador interativo na página para maximizar o tempo de tela (dwell time).`
        },
        {
          heading: `H2: Comparativo de Retorno Real: CDB vs CDI vs Poupança`,
          content: `Tabela comparativa direta de rentabilidade pós-imposto de renda, essencial para atrair snippet de tabela do Google.`
        },
        {
          heading: `H2: Perguntas Frequentes sobre ${keyword} (FAQ - Schema)`,
          content: `Seção de FAQ otimizada respondendo as 3 dúvidas mais buscadas (People Also Ask).`
        }
      ],
      adsensePlacements: [
        { position: "Abaixo do Título (H1)", type: "Display Horizontal", cpcEstimate: "Nicho de Alto CPC", tip: "Posicionamento nobre de anúncio para alta visibilidade imediata ao carregar a página." },
        { position: "Meio do Conteúdo (antes da tabela)", type: "In-Article Nativo", cpcEstimate: "Nicho de Alto CPC", tip: "Evita cegueira de banner e engaja o leitor de forma integrada ao longo da leitura." },
        { position: "Abaixo da ferramenta interativa", type: "Anúncio Responsivo Integrado", cpcEstimate: "Nicho de Alto CPC", tip: "Anúncio contextualmente relevante. O leitor calcula o retorno e tende a buscar soluções financeiras como corretoras." },
        { position: "Fim do Artigo / FAQ", type: "Recomendação de Conteúdo Monetizado", cpcEstimate: "Nicho de Médio CPC", tip: "Mantém monetização residual com ofertas adicionais no fechamento do texto." }
      ],
      eeatSignals: [
        "Inclusão de assinatura com biografia técnica de analista certificado (ex: CNPI ou CFP) para atestar expertise profissional real.",
        "Links de referência para sites governamentais oficiais como Banco Central do Brasil (BCB), Portal do Tesouro Nacional ou Comissão de Valores Mobiliários (CVM).",
        "Seção visível de transparência sobre riscos informando que investimentos de renda variável oscilam e rentabilidade passada não garante ganhos futuros."
      ]
    });
  }

  try {
    const prompt = `Você é um analista de investimentos de elite e maior especialista em SEO do Brasil.
    Gere uma estrutura de artigo científica sobre o seguinte nicho:
    Nicho principal: ${niche}
    Subnicho: ${subniche}
    Palavra-chave principal: ${keyword}

    O seu objetivo é criar o blueprint perfeito para ranquear em 1º lugar no Google para essa palavra-chave, com foco em boas práticas do AdSense e retenção de UX máxima. Não inclua estatísticas de RPM, taxas de cliques (CTR) simuladas ou dados estatísticos artificiais sobre o site nas recomendações. Foque puramente no valor instrucional.

    Retorne a resposta EXCLUSIVAMENTE em formato JSON (válido) com a seguinte estrutura em português:
    {
      "title": "Título H1 extremamente chamativo, curioso e otimizado para clique legítimo",
      "metaDescription": "Meta description persuasiva abaixo de 155 caracteres",
      "slug": "url-slug-amigavel",
      "primaryKeyword": "A palavra-chave inserida",
      "secondaryKeywords": ["Lista de 5 palavras-chave LSI/secundárias de alto tráfego"],
      "outline": [
        { "heading": "Título H2 ou H3 otimizado para SEO semântico", "content": "Explicação curta do que deve ser escrito nesta seção para atrair o Featured Snippet ou reter o usuário" }
      ],
      "adsensePlacements": [
        { "position": "Localização", "type": "Tipo de bloco recomendado", "cpcEstimate": "Nicho de Alto CPC ou Médio CPC", "tip": "Dica estratégica de posicionamento sem citar métricas de RPM ou taxas exatas do site" }
      ],
      "eeatSignals": [
        "Lista de 3 sinais de EEAT profissionais e fontes que devem ser citadas"
      ]
    }
    
    Atenção: Não adicione tags de bloco de código (\`\`\`json ...) na resposta, apenas o texto JSON puro para que eu possa fazer parse de imediato.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const responseText = response.text || '';
    const cleanJson = responseText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();
      
    const data = JSON.parse(cleanJson);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    res.status(500).json({ error: "Erro ao gerar outline inteligente com Gemini: " + error.message });
  }
});

// Endpoint dinamico de Sitemap.xml para leitura do Google Search Console (Vercel automatic host routing)
app.get('/sitemap.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  const protocol = req.headers['x-forwarded-proto'] || (req.secure ? 'https' : 'http');
  const host = req.headers.host || 'valorizepremium.com.br';
  const baseUrl = `${protocol}://${host}`;
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>2026-05-22</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/como-investir-100-mil-reais-para-viver-de-renda-passiva</loc>
    <lastmod>2026-05-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
  res.send(xml.trim());
});

// Setup Vite Dev server or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app._router.stack = app._router.stack || [];
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
