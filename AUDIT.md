# Auditoria da fonte e da curadoria v1

## Fonte

- Repositório: `yuhonas/free-exercise-db`
- Ficheiro: `dist/exercises.json`
- Data de obtenção: 2026-08-24
- Total observado: 873 registos
- SHA-256: `d68a817484964095e6af0be2cdcbcc2c2504168d1d190c7d5c725ce52f3ae1f4`
- Licença declarada: Unlicense / dedicação ao domínio público

O ficheiro auditado continha 581 exercícios de força, 123 de alongamento, 61 de pliometria, 38 de powerlifting, 35 de halterofilismo olímpico, 21 de strongman e 14 de cardio.

## Decisões de âmbito

A v1 seleciona 77 exercícios de força relevantes para sessões presenciais generalistas. A seleção não pretende ser uma reprodução integral do dataset. Dá prioridade a:

- padrões básicos de empurrar, puxar, agachar, hinge, unilateral e estabilidade do core;
- nomes claros para PT e praticante;
- equipamento habitualmente disponível em ginásios;
- uma quantidade manejável para onboarding/importação inicial.

Foram excluídos:

- alongamentos, cardio, strongman, halterofilismo e variantes competitivas;
- variantes mínimas de pegada, amplitude ou implemento com pouco valor numa biblioteca inicial;
- exercícios redundantes, muito avançados ou difíceis de supervisionar;
- imagens, caminhos de imagens, instruções e quaisquer vídeos.

## Normalização

- Os IDs seguem `kebab-case`, são únicos e não dependem do idioma.
- Cada exercício tem exatamente uma região e um grupo muscular principal, conforme a hierarquia do app.
- O equipamento foi reduzido a termos técnicos consistentes (`barbell`, `dumbbell`, `cable`, `machine`, `bodyweight`, etc.).
- Os nomes PT foram adaptados para português europeu de uso corrente em ginásio; os nomes EN foram simplificados quando a fonte incluía qualificadores desnecessários.
- `videoUrl` é sempre `null` nesta versão.
- Cada entrada conserva o ID e o nome do registo original para rastreabilidade.

## Limitações conhecidas

- A classificação num único grupo perde deliberadamente informação sobre músculos secundários.
- Alguns nomes técnicos variam entre profissionais e regiões lusófonas.
- A seleção editorial e as traduções precisam de revisão prática por um PT antes da publicação definitiva.
- A Unlicense cobre a fonte indicada, mas este pacote não faz afirmações sobre conteúdos externos que venham futuramente a ser ligados em `videoUrl`.

