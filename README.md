# Nextroia — Site Institucional e Portfólio

Site estático em Next.js (App Router) preparado para exportação limpa na **Cloudflare Pages** com domínio próprio **https://nextroia.com.br**.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Verificações antes de publicar:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy na Cloudflare Pages

O projeto utiliza `output: "export"` e `images: { unoptimized: true }` no `next.config.ts`, gerando arquivos estáticos puros na pasta `out/`.

- **Framework preset:** `Next.js (Static HTML Export)` (ou `None`)
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Node.js:** v20+ (ou v22+/v24+)

O arquivo `public/_headers` é copiado automaticamente para `out/_headers` e aplica cabeçalhos de segurança (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) e cache longo para `/_next/static/*` e `/images/*`.

## Configuração Centralizada (E-mail e Links)

Todos os links externos, metadados principais e o e-mail de contato ficam em [`src/config/site.ts`](src/config/site.ts).

Para migrar o e-mail (por exemplo, de `nextroia@outlook.com` para `contato@nextroia.com.br`), basta alterar `siteConfig.contact.email` e `siteConfig.contact.mailto` nesse único arquivo e rodar um novo build.

## Como Adicionar Novos Posts (`#conteudos`)

1. Converta as imagens para `.webp` (proporção `4:5`, largura recomendada `1080px`, nomes em kebab-case sem espaços ou acentos) e salve em `public/images/posts/`:
   - Arte única: `public/images/posts/meu-post.webp`
   - Carrossel: `public/images/posts/meu-carrossel/01-capa.webp`, `02-slide.webp`, ...
2. Abra [`src/data/posts.ts`](src/data/posts.ts) e adicione um novo objeto ao array `posts`:

```ts
{
  id: "slug-do-post",
  title: "Título curto e objetivo",
  category: "Hardware & Upgrade",
  summary: "Resumo claro exibido no card e no modal.",
  // Opcional: lista estruturada de etapas/detalhes exibida no modal
  details: [
    { label: "Diagnóstico", text: "O que foi encontrado na prática." },
  ],
  slides: [
    {
      src: "/images/posts/meu-post.webp",
      alt: "Descrição acessível da imagem",
      caption: "Legenda opcional do slide",
    },
  ],
  // Opcional: botão de ação no modal
  cta: {
    label: "Saiba mais",
    href: "https://exemplo.com",
  },
},
```

3. Use `featured: true` apenas no post principal que deve abrir em destaque.

## Como Adicionar Novas Dicas (`#dicas`)

Abra [`src/data/tips.ts`](src/data/tips.ts) e adicione um novo item ao array `tips`:

```ts
{
  id: "identificador-unico",
  category: "Hardware", // "Hardware" | "Segurança" | "Redes"
  title: "Título direto da dica",
  description: "Explicação prática e acessível em 2 ou 3 linhas.",
  icon: "laptop", // "laptop" | "thermometer" | "hard-drive" | "shield-alert" | "wifi" | "key-round"
},
```

O filtro da seção `#dicas` atualiza automaticamente com base na propriedade `category`.

## Estrutura Principal

- `src/config/site.ts` — URL oficial, e-mail, links externos e navegação.
- `src/data/posts.ts` — Conteúdos e casos reais (`#conteudos`).
- `src/data/tips.ts` — Dicas e boas práticas (`#dicas`).
- `src/data/services.ts` — Dados das páginas `/servicos` e `/servicos/[slug]`.
- `app/page.tsx` — Página principal com a ordem oficial das seções.
- `app/components/` — Navbar, HomeSlider, PostsGallery (com modal acessível), TipsSection e CopyEmailButton.
- `public/_headers` — Cabeçalhos de segurança e cache para a Cloudflare Pages.
- `public/images/posts/` — Imagens otimizadas em `.webp` dos posts.
