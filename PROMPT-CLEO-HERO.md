# PROMPT — Componente CleoHero (Nível 0)

> Cole este bloco no Claude Code dentro do repositório da landing do Classes Control.
> Antes de rodar, copie a pasta `01-hero/` para `public/cleo/`.

---

## Contexto

Projeto: landing page do **Classes Control** (SaaS de gestão para escolas de idiomas).
Stack: Next.js App Router com `src/`, TypeScript strict, TailwindCSS, shadcn/ui.
Convenções: código e identificadores em inglês, textos de UI em português do Brasil.

Asset já disponível: `public/cleo/cleo-hero-acenando.png` — mascote "Cléo", PNG com fundo transparente, 523×630px, corpo off-white sobre fundo escuro, faixa violeta no peito, luzes cianas no visor.

## Tarefa

Crie o componente `src/components/cleo-hero.tsx` — o mascote animado do hero, usando **apenas CSS/Tailwind e transforms**. Sem bibliotecas de animação, sem Framer Motion, sem canvas, sem WebGL.

## Requisitos de animação

Quatro camadas de movimento com **durações propositalmente diferentes e não múltiplas entre si**, para que os ciclos nunca sincronizem e o movimento não pareça mecânico:

1. **Flutuação vertical** — `translateY` oscilando entre `-10px` e `+10px`, duração `6s`, `ease-in-out`, loop infinito alternado.
2. **Inclinação** — `rotate` oscilando entre `-2deg` e `+2deg`, duração `7s`, `ease-in-out`, loop infinito alternado.
3. **Glow de contato no chão** — uma elipse desfocada posicionada abaixo do personagem, em ciano `#22D3EE`. Ela precisa animar em **contra-fase** com a flutuação: quando o Cléo sobe, a elipse encolhe e perde opacidade; quando desce, ela cresce e ganha opacidade. Duração `6s` (mesma da flutuação), com `scaleX` de `1` a `0.8` e `opacity` de `0.55` a `0.3`. Use `filter: blur(18px)`.
4. **Parallax de mouse** — o conjunto todo desloca no máximo `±12px` em X e `±8px` em Y seguindo a posição do cursor dentro da seção do hero. Aplique via CSS custom properties atualizadas por um listener de `mousemove`, com `transition` de `300ms ease-out` para suavizar. Faça throttle com `requestAnimationFrame`.

## Requisitos técnicos

- Componente client-side (`"use client"`).
- Use `next/image` com `priority` e `sizes` correto. **Não** ultrapasse 300px de largura renderizada em CSS — a imagem é 523px de largura nativa, e ampliar além disso perde nitidez.
- As transforms de flutuação/inclinação e a transform de parallax devem ficar em **elementos aninhados diferentes**, nunca somadas na mesma propriedade `transform` (senão uma sobrescreve a outra).
- Anime somente `transform`, `opacity` e `filter`. Nada de animar `top`, `left`, `width` ou `height`.
- Adicione `will-change: transform` apenas nos elementos que animam continuamente.
- Respeite `prefers-reduced-motion: reduce`: com essa preferência ativa, desligue todas as animações e o parallax, deixando o personagem estático e centralizado.
- No mobile (abaixo de `md`), desative o listener de parallax por completo — não há cursor e o listener só gasta bateria.
- Registre os keyframes como utilitários no `tailwind.config.ts` (chaves `float`, `tilt`, `glowPulse`), não como `<style jsx>` solto.
- Tipagem estrita, sem `any`. Aceite uma prop opcional `className` para composição.

## Entregáveis

1. `src/components/cleo-hero.tsx`
2. As extensões de `keyframes` e `animation` no `tailwind.config.ts`
3. Um exemplo de uso dentro de uma `<section>` de hero, com o Cléo à esquerda e espaço livre à direita para headline e CTA, responsivo (empilhado no mobile, lado a lado a partir de `md`)

Não crie arquivos além desses. Não instale dependências novas.
