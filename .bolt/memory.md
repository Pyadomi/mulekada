# Project memory

## Product intent & audience

- Aplicação web (Vite + React) que apresenta integrantes de um grupo, com foto principal e galeria de fotos de resenha por pessoa.
- Foco em exibir cada membro individualmente, com estrutura de pastas organizada por pessoa.

## Brand personality & voice

- Tom informal, descontraído (termos como "zoadas", "boas", "resenha").
- Português brasileiro.

## Visual design & UX direction

- Cada integrante possui uma foto principal ("boas") e múltiplas fotos de resenha ("zoadas").
- Fotos coletivas (grupo) são reutilizadas nas galerias individuais dos integrantes que aparecem nelas.
- Legendas geradas automaticamente do nome do arquivo (ex.: `babas_paulada.jpeg` → "BABAS & PAULADA"; `camilo_gustavo.jpeg` → "CAMILO & GUSTAVO").

## Decisions, constraints & rationale

- Imagens em `src/assets/<nome>/boas`, `src/assets/<nome>/zoadas`, `src/assets/coletivas/`.
- **Auto-descoberta de fotos via `import.meta.glob` (Vite):** basta adicionar arquivos nas pastas e eles aparecem automaticamente, sem citar cada foto no código.
- A primeira foto encontrada na pasta `boas` de cada integrante vira a foto principal.
- `members.ts` agora define apenas a lista de membros; as fotos são resolvidas por glob, não por referência manual.
- Imagem de teste `editorial-portrait` removida; `editorialPortrait` permanece apenas como classe CSS no código.
- `favicon.png` referenciado em `index.html`, permanece na raiz `public`.
- Membros conhecidos: Paulo, Gustavo, Camilo, Miguel, Gabriel.
- Build validado após mudança para auto-descoberta (Vite build passou).

## Open questions & assumptions

- Assumido que "boas" = foto principal (uma por membro) e "zoadas" = fotos de resenha (múltiplas).
- Assumido que fotos coletivas devem aparecer nas galerias individuais de todos os integrantes nelas.
- Ordem de exibição das fotos dentro de cada pasta depende da ordenação do glob (alfabética por padrão do Vite); pode precisar de controle futuro.
- Necessidade futura: definir se novas fotos coletivas seguirão o mesmo padrão de cópia ou se haverá referência compartilhada.