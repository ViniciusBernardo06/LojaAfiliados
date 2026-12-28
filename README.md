# Clima Certo — Vitrine de Afiliados Mercado Livre

Vitrine estática, rápida e mobile-first para produtos de conforto térmico (verão/calor extremo), pronta para adaptar para outras estações (inverno, meia-estação).

## Como personalizar em minutos

### 1. Trocar nome da marca, estação e links de WhatsApp/Telegram
Edite o arquivo [`config.js`](config.js):
- `brandName`: nome da sua marca.
- `links.whatsappGroup`: link de convite do grupo de WhatsApp.
- `links.telegramGroup`: link do canal no Telegram.
- `activeSeason`: troque entre `"verao"` e `"inverno"` (ou crie novas chaves) para mudar os textos do topo, hero e abas sem mexer no HTML.

### 2. Trocar links de afiliado, preços e fotos dos produtos
Edite o arquivo [`products.js`](products.js). Cada objeto do array `window.PRODUCTS_DATA` representa um card:

```js
{
  id: "mini-ventilador-portatil-usb",
  title: "Mini Ventilador Portátil Dobrável USB Recarregável",
  image: "assets/images/mini-ventilador-usb.jpg", // ou URL externa da foto
  affiliateUrl: "https://mercadolivre.com/sec/SEU_LINK",
  price: 49.9,
  oldPrice: 79.9, // ou null se não quiser exibir desconto
  rating: 4.8,
  reviewsCount: 1842,
  full: true, // true exibe selo verde "Full"
  budget: "ate-100", // "ate-100" | "custo-beneficio" | "ate-500"
  category: "rua-carro", // "quarto-escritorio" | "rua-carro" | "pets"
  compareGroup: "ventilador", // "ventilador" | "climatizador" | null
  featured: true,
  season: "verao",
}
```

> Todos os botões de compra já saem configurados com `target="_blank"` e `rel="noopener noreferrer sponsored"`.

## Como publicar na Vercel (grátis, zero build)

1. Suba esta pasta para um repositório no GitHub.
2. Acesse a Vercel → **Add New Project** → selecione o repositório.
3. Deixe **Framework Preset** como `Other` (sem build command) e clique em **Deploy**.

O arquivo [`vercel.json`](vercel.json) já configura URLs limpas e cabeçalhos de cache para imagens e scripts.
