# Design System — LinkPix

## 1. Objetivo

Diretrizes visuais para criar novas páginas do LinkPix mantendo uma identidade consistente, reconhecível e com aparência de produto real.

A referência visual é uma interface SaaS moderna, editorial e minimalista, com bastante respiro, tipografia forte, superfícies bem definidas e uso intencional de cor.

**Não transformar toda página em uma coleção de cards.** A composição deve ser definida pelo conteúdo e pela função da página.

## 2. Princípios

### Conteúdo antes da decoração

Priorizar:

1. hierarquia da informação;
2. clareza das ações;
3. leitura rápida;
4. agrupamento lógico;
5. consistência.

Evitar elementos decorativos sem função.

### Anti-AI-slop

Evitar:

- excesso de cards independentes;
- repetição de `ícone + título + descrição`;
- excesso de badges;
- gradientes decorativos;
- sombras exageradas;
- glassmorphism sem função;
- elementos flutuantes aleatórios;
- grandes números usados apenas para preencher espaço;
- bento grid como solução padrão.

A interface deve parecer desenhada para aquela funcionalidade específica.

### Uma ideia visual dominante por página

Exemplos:

- carteira → saldo + saque + histórico;
- doações → fila de alertas + histórico + controles;
- integrações → conexões + configuração;
- landing page → proposta de valor + demonstração + funcionalidades + como funciona + FAQ + CTA.

## 3. Identidade visual

### Cor de marca

A identidade é **monocromática**: tinta quase preta `#111216` sobre superfícies claras.

Usar a tinta principalmente em:

- CTAs primários (pill preta com texto branco);
- títulos e valores financeiros;
- estados ativos;
- texto principal.

O resto da interface vive em neutros claros (`#FCFCFC` página, `#FFFFFF` card,
`#F1F1F1` superfície). O amarelo `#FED130` é reservado a pendência/destaque
pontual e o azul `#007AFF` a informação.

### Cores semânticas

- verde escuro → sucesso/concluído (`success-solid`);
- amarelo/âmbar → pendente/atenção (`highlight`);
- vermelho → erro/perigo (`error-solid`);
- azul → informação (`info`).

Cores semânticas não devem ser usadas apenas como decoração.

## 4. Tipografia

A tipografia deve criar uma hierarquia forte e simples com uma única fonte:
**Inter** (fonte variável via `@fontsource-variable/inter`, pesos 100–900).

**Títulos:** médios (500) a semibold (600), curtos, com tracking negativo
(-1 a -3px em displays). Evitar extrabold como padrão.

**Subtítulos:** menores e usados para contextualizar, em `ink/50`–`ink/60`.

**Corpo:** 13–16px, confortável para leitura e com contraste suficiente.

**Rótulos de seção:** 11px uppercase, extrabold, tracking largo, em `muted`.

**Valores financeiros:** recebem destaque tipográfico (48–72px, medium,
tracking apertado, `tabular-nums`) quando forem a informação principal.

## 5. Layout

Usar uma área principal centralizada, com largura máxima adequada para desktop e bastante respiro.

Evitar:

- conteúdo espremido;
- excesso de colunas;
- margens inconsistentes;
- componentes ocupando espaço sem necessidade.

### Grid

Grid deve organizar relações entre conteúdos, não preencher espaço.

Uma página pode misturar:

- bloco principal;
- coluna secundária;
- lista;
- tabela;
- seção de destaque;
- área livre.

A composição não precisa ser simétrica.

### Bento grid

Bento grid é permitido, mas não obrigatório.

Usar quando diferentes funcionalidades independentes realmente se beneficiam de uma composição modular.

Para páginas transacionais, preferir estruturas mais claras, como listas e tabelas, quando forem mais adequadas.

## 6. Cards e superfícies

Um card deve representar uma unidade real de informação ou interação.

Exemplos adequados:

- saldo disponível;
- chaves Pix;
- status da conta;
- funcionalidade independente;
- demonstração de produto.

Evitar repetir `ícone + título + descrição` apenas para preencher uma grade.

Nem todo conteúdo precisa estar dentro de uma caixa.

### Superfícies

Usar níveis de superfície para criar hierarquia:

- página;
- seção;
- bloco principal;
- elemento interativo.

### Bordas

Preferir bordas discretas e consistentes.

Elementos maiores podem ter raio maior que controles pequenos.

## 7. Dashboard

A interface autenticada deve priorizar produtividade.

Estrutura geral:

- navegação;
- cabeçalho da página;
- conteúdo principal;
- ações relevantes;
- dados e histórico.

### Desktop

Usar sidebar persistente.

### Mobile

Adaptar a navegação ao espaço disponível. Não simplesmente reduzir o desktop até caber.

## 8. Páginas financeiras

Devem transmitir:

- confiança;
- precisão;
- estabilidade;
- clareza;
- controle.

Evitar visual excessivamente lúdico.

### Carteira

Hierarquia recomendada:

1. saldo disponível;
2. ação de saque;
3. valores pendentes/bloqueados;
4. chaves Pix;
5. histórico de saques.

O saldo deve ser o principal elemento visual.

O histórico deve priorizar leitura e comparação, usando tabela ou lista estruturada quando apropriado.

**Não transformar cada saque em um grande card colorido.**

### Doações

Priorizar:

- visualizar fila;
- pausar;
- pular alerta;
- testar alerta;
- repetir;
- ouvir áudio;
- consultar histórico;
- filtrar.

A interface deve favorecer operação rápida e alta densidade de informação.

## 9. Landing page

A landing page deve apresentar o produto, e não simplesmente reproduzir o dashboard.

### Hero

Pode utilizar texto centralizado.

Estrutura:

- eyebrow/contexto;
- título forte;
- descrição curta;
- CTA principal;
- CTA secundário opcional;
- demonstração visual real do produto.

Deve comunicar rapidamente:

**o que é + para quem é + por que é útil.**

### Demonstração

Preferir exemplos reais do produto:

- dashboard;
- fila de doações;
- alerta;
- pagamento;
- mensagem recebida;
- configuração.

Evitar mockups genéricos que poderiam representar qualquer SaaS.

### Funcionalidades

As funcionalidades devem ser apresentadas por exemplos concretos de uso.

Bento grid pode ser usado aqui.

Exemplos:

- uma doação chegando;
- alerta de áudio sendo reproduzido;
- regras sendo configuradas;
- histórico de pagamentos;
- integração com OBS.

Evitar uma grade formada apenas por ícones e descrições.

### Como funciona

Mostrar o fluxo real em poucos passos.

Exemplo:

1. crie sua conta;
2. conecte seu Pix;
3. configure os alertas;
4. receba sua primeira doação.

### FAQ

Usar estrutura simples e escaneável.

### CTA final

Reforçar a ação principal sem criar uma nova linguagem visual.

## 10. Estados

Componentes devem considerar:

- default;
- hover;
- focus;
- active;
- disabled;
- loading;
- success;
- warning;
- error.

Não depender exclusivamente de cor para comunicar estados.

## 11. Dark mode

Existe tema claro e escuro (`light`/`dark`, persistido em `localStorage` e
aplicado pela classe `.dark` no `<html>`). A landing e as páginas legais ficam
fora: são sempre claras.

O escuro não é inversão mecânica: só os tokens de "superfície e texto"
mudam de valor; sólidos ficam fixos.

- Canvas `#0C0D10`, card `#141519`, superfície `#1A1B1F`, field `#1E1F24`.
- Tinta vira clara (`#F3F3F4`) e `muted` acompanha - então texto, hairlines
  (`ink/10`) e ninhos (`ink/5`) invertem juntos.
- A ação primária inverte: pill clara (`inverse #F3F3F4`) com texto escuro
  (`on-inverse #111216`).
- O rail lateral continua escuro (`#08090B`) nos dois temas.
- Chips claros fixos (pill branca do menu ativo, selos) usam texto fixo
  (`on-light #111216`).
- Sólidos semânticos (`success-fill`, `error-fill`) e o amarelo de destaque
  não mudam; para texto sobre tint usam-se `success-solid`/`error-solid`, que
  clareiam no escuro.
- Contraste mínimo 4.5:1 para texto; controles ≥3:1 (WCAG 1.4.11).

## 12. Responsividade

Projetar a hierarquia antes de adaptar o layout.

### Desktop

Permitir sidebar, múltiplas colunas, áreas de apoio, tabelas e demonstrações maiores.

### Tablet

Reduzir colunas e priorizar o conteúdo principal.

### Mobile

Priorizar:

1. informação principal;
2. ação principal;
3. conteúdo essencial;
4. conteúdo secundário.

Não simplesmente reduzir todos os componentes proporcionalmente.

## 13. Regras para gerar novas páginas com IA

Ao criar uma nova página:

1. entender a função;
2. identificar a informação mais importante;
3. definir a hierarquia;
4. escolher a composição;
5. escolher componentes;
6. aplicar a identidade visual;
7. revisar espaçamento e alinhamento;
8. revisar responsividade;
9. revisar contraste e estados nos dois temas;
10. eliminar elementos decorativos sem função.

A IA deve preservar a linguagem visual do sistema, mas não repetir mecanicamente a mesma estrutura.

Uma nova página pode ter composição diferente quando isso melhorar a experiência.

## 14. Checklist anti-slop

- [ ] A hierarquia é clara?
- [ ] O elemento mais importante recebe maior destaque?
- [ ] Cada card possui uma razão real para existir?
- [ ] Existem cards que poderiam ser conteúdo normal?
- [ ] Existe repetição excessiva de `ícone + título + descrição`?
- [ ] O bento grid realmente melhora a apresentação?
- [ ] As cores possuem função?
- [ ] Há elementos decorativos sem propósito?
- [ ] A página parece específica para o LinkPix?
- [ ] A composição funciona sem depender de efeitos visuais?
- [ ] O layout funciona em telas menores?
- [ ] O contraste é suficiente nos dois temas?
- [ ] As ações principais são imediatamente identificáveis?
- [ ] O resultado parece uma interface de produto real, e não uma coleção de componentes de demonstração?

## 15. Regra final

**Não existe uma estrutura obrigatória para todas as páginas.**

O que deve ser consistente:

- identidade visual;
- tipografia;
- espaçamento;
- tratamento de superfícies;
- cores;
- componentes;
- estados;
- responsividade;
- simplicidade;
- hierarquia.

A composição deve mudar de acordo com o conteúdo.

**Consistência não significa repetição.**

## 16. Tokens normativos (extraídos da landing)

Valores exatos. Componentes usam os tokens semânticos (`app/app.css @theme`),
nunca estes hex literais. A referência visual é a landing
(`app/routes/public/landing.tsx` + `app/components/landing/`).

### Cores

| Token | Hex | Uso |
|---|---|---|
| Canvas | `#FCFCFC` | fundo da página |
| Card | `#FFFFFF` | superfícies |
| Surface / ninho | `#F1F1F1` | painéis suaves, tiles, leitura aninhada |
| Field | `#F5F5F5` | preenchimento de inputs, selects, datas, OTP |
| Tinta | `#111216` | títulos, valores, ênfases, sidebar e ação primária |
| Muted | `#A4A4A5` | meta, labels, placeholder, ícones idle |
| Info | `#007AFF` | informação, processando |
| Highlight | `#FED130` | pendência/destaque pontual |
| Success sólido | `#4C5E27` | concluído, confirmações (texto branco) |
| Error sólido | `#A02A2A` | perigo, falhas (texto branco) |

No dark, só os tokens que invertem mudam: canvas `#0C0D10`, card `#141519`,
surface `#1A1B1F`, field `#1E1F24`, ink `#F3F3F4`, muted `#8D8E93`,
inverse `#F3F3F4`, on-inverse `#111216`, rail `#08090B`, info `#5AA7FF`,
success-solid `#A9C47A`, error-solid `#E79A9A`. Fills semânticos e
`on-light`/`highlight` ficam fixos.

### Layout

`--spacing-header: 81px` (header fixo da landing) · `--spacing-section: 160px`
(respiro entre seções) · `--container-page: 1248px` (`max-w-page`).

### Raios

Card/seção `24px`–`32px`, linha `rounded-2xl`, tile `rounded-xl`, resto pill
`rounded-full`. Card sem sombra. Shell desktop com `rounded-l-[24px]` ("pontas")
e scroll interno (shell travado).

### Regra de fills (interativo × leitura)

Leitura usa ninho de tinta: `ink/5` ou `surface` para badges, tiles,
contadores, resumos. Elemento interativo usa `field` como preenchimento, sem
borda; foco é `ring-ink/15`. Seleção e ação usam a tinta: pill preta
(`bg-ink text-white`) para o item ativo, `ink` para o radio/indicador.
Opções selecionáveis em lista usam divisória (`divide-ink/10`), não uma caixa
por item: nem todo conteúdo precisa estar dentro de uma caixa.
Hairlines sempre em `ink/10`; bordas de card e divisórias compartilham a mesma
gramatura. Hairlines nunca escurecem para "compensar": se a compreensão
depende de enxergar a divisória, o layout está errado — usa-se respiro +
tipografia.
