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

## Decisions, constraints & rationale

- Estrutura de pastas de imagens organizada por integrante: `<nome>/boas`, `<nome>/zoadas`.
- Pasta `coletivas` armazena fotos de grupo; cópias também são colocadas nas pastas `zoadas` de cada integrante presente na foto, para evitar dependência entre pastas de membros diferentes.
- Membros conhecidos: Paulo, Gustavo, Camilo, Miguel, Gabriel.
- Imagens são importadas via `src/members.ts`; único arquivo que referencia as fotos dos integrantes.
- `favicon.png` é referenciado em `index.html` e permanece na raiz `public`.
- Build validado após reorganização (Vite build passou).

## Open questions & assumptions

- Assumido que "boas" = foto principal (uma por membro) e "zoadas" = fotos de resenha (múltiplas).
- Assumido que fotos coletivas devem aparecer nas galerias individuais de todos os integrantes nelas.
- Necessidade futura: definir se novas fotos coletivas seguirão o mesmo padrão de cópia ou se haverá referência compartilhada.