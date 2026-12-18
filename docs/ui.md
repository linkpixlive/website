# UI — design.md como lei

> Verificado contra o código em 2026-12-15.

`design.md` é a spec visual; o código é a tradução: `app/app.css @theme` (tokens) + `components/ui/classes.ts` + `header-styles.ts` (classes).

## Tokens (usar, nunca hex literal)

Tokens definidos em `app/app.css @theme` (a landing, sempre clara, é onde eles aparecem com mais frequência):

Canvas `#FCFCFC` · card `#fff` · surface/ninho `#F1F1F1` · field `#F5F5F5` · tinta `#111216` · muted `#A4A4A5` · info `#007AFF` · highlight `#FED130` (só pendência/destaque). Ação primária = pill `bg-inverse text-on-inverse`.

Dois temas (claro/escuro) via classe `.dark` no `<html>`; a landing e as páginas legais são sempre claras. O rail é escuro nos dois temas. Tema atual: canvas `#FCFCFC` / card `#fff` / surface `#F1F1F1` / field `#F5F5F5` / tinta `#111216` / muted `#A4A4A5`; no escuro: canvas `#0C0D10` / card `#141519` / surface `#1A1B1F` / field `#1E1F24` / tinta `#F3F3F4` / muted `#8D8E93`. Ação primária = pill `inverse` (preta no claro, clara no escuro) com texto `on-inverse`. info `#007AFF` · highlight `#FED130` · `success-fill #4C5E27 / error-fill #A02A2A` (sólidos com texto branco, fixos); `success-solid`/`error-solid` são as versões de texto, que clareiam no escuro.

Radius: card/seção `24–32px`, linha `rounded-2xl`, controle pill `rounded-full`. Card sem sombra (hairline `border-ink/10` + fill definem a superfície). Motion ≤300ms `ease-out` com delay direcional no rail. Fonte única: Inter.

## Compartilhados

`CARD_CLASS`, `SECTION_HEADING_CLASS`, `LINK_CLASS`, `STAT_NUMBER_CLASS`, `ICON_TILE_CLASS`, `MENU_ITEM_CLASS`. Proibidos: `bg-white` literal, `hover:bg-black`, `hover:text-blue-700`, `text-emerald-700`, hexes arbitrários.

## Icon

Só via `ui/Icon` (`name`, `size`, `strokeWidth` → tier: `<2` linear, `2–2.2` outline, `≥2.3` bold). Nunca importar `@solar-icons/react` direto, nunca SVG hand-drawn.

## Shell

Toda view autenticada: rail `w-60` recolhível (88px, transição com delay direcional) / drawer mobile-tablet com push (`max-lg:translate-x-72`, sem backdrop) + canvas claro com `lg:rounded-l-[24px]` e scroll interno (`lg:h-dvh`, shell travado). O rail é escuro (`bg-rail`, como o footer da landing); o conteúdo é claro. Rodapé do rail: user card + popup (Conta/Minha página/Aparência/Sair) + botão Recolher. Página = título semibold 28px + conteúdo solto com hairlines. Públicas (`/:username`, `/doacao/:id`, `reset-password`): coluna `max-w-md` sem shell. Login, cadastro, cadastro completo, esqueci-senha e verificação de e-mail abrem em modal sobre a landing (`AuthModal`), com a landing renderizada atrás.
