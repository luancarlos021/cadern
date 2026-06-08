# CLAUDE.md

# Projeto

Portal institucional para igreja inspirado na Yah Church.

O objetivo é criar uma plataforma moderna, rápida e simples de manter, permitindo que usuários não técnicos publiquem conteúdo sem depender de desenvolvedores.

---

## Objetivos do Negócio

O sistema deve permitir:

* Apresentar a igreja para visitantes.
* Publicar artigos e notícias.
* Divulgar eventos.
* Receber dízimos e ofertas.
* Divulgar ministérios.
* Facilitar contato e localização (Onde estamos).
* Gerar tráfego orgânico através de SEO.

---

## Estrutura do Site

/
├── Home
├── Sobre (Finalizada)
├── Ministérios (Listagem e Detalhe)
├── Notícias (Blog com paginação)
├── Eventos (Slider, Listagem e Detalhe)
├── Contribua (Doar com PIX)
└── Contato (Informações e Mapa)

---

## Página Inicial (Home)

A Home deve conter, na ordem:

1. **Banner Principal**: 4 cards dinâmicos (Eventos, Notícias ou links externos).
2. **Sobre a Igreja**: Descrição breve + Imagem da igreja.
3. **Próximos Eventos**: Lista com botão "Ver todos os eventos".
4. **Notícias**: Cards horizontais com botão "Ver todas as notícias".
4.1 * Breadcrumb (Home / Eventos / Detalhe).
5. **Contribua**: Seção com chamada para doação.

---

## Notícias (Blog)

* **Objetivo**: Principal canal de conteúdo.
* **Detalhe da Notícia**: 
  * Breadcrumb (Home / Notícias / Detalhe).
  * Imagem, Tag (Categoria), Título, Data.
* **Estrutura**: Título, Slug, Resumo, Conteúdo (Blocks), Imagem, Categoria, Data.

---

## Modelagem do CMS

* **Global Settings**: churchName, logo, address, whatsapp, email, instagram, facebook, youtube, serviceSchedule, pixKey, heroTitle, heroSubtitle, heroImage.
* **Post (Notícia)**: title, slug, excerpt, content (blocks), coverImage, category, publishedAt.
* **Event**: title, description, date, time, location, image.
* **Ministry**: name, description, leader, image, contact.
* **Banner**: title, link, image, type (event/news/link).

---

## Identidade Visual

A paleta de cores deve ser baseada na logo da CADERN:

* **Primary (Azul Marinho)**: `#002D5B`
* **Accent (Vermelho Carmesim)**: `#A00000`

---

## Diretrizes para IA

1. TypeScript estrito.
2. App Router e Server Components.
3. Consistência: Identificadores em inglês, conteúdo da interface em português.
4. SEO otimizado.
5. Compatibilidade SSR: Ao importar ícones do `@phosphor-icons/react`, use o caminho `/dist/ssr` para evitar erros de hidratação.
6. Layout e Visual: Baseado nas cores da CADERN (Azul Marinho e Vermelho Carmesim). Páginas de detalhes utilizam estrutura de Header Banner + Card central.

---

## Critérios de Sucesso

* Site funcional, rápido (Performance > 90) e totalmente administrável via Strapi.
