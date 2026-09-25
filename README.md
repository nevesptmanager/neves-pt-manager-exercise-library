# Neves PT Manager — Biblioteca Canónica de Exercícios (v2.0.0)

Catálogo canónico e desacoplado de exercícios para o ecossistema Neves PT Manager (Android App e Web Neves Client).
Esta biblioteca foca-se nos **movimentos fundamentais e anatómicos**, removendo especificações rígidas de equipamento dos títulos (o equipamento é selecionado dinamicamente durante a prescrição pelo PT) e inclui descrições técnicas de execução e vídeos demonstrativos públicos no YouTube.

## Taxonomia e Cobertura (44 Exercícios Canónicos)

- **Membros Superiores (`upper` / Membros Superiores)**
  - **Peito (`chest` / Peito)** (6 exercícios): Supino Plano, Supino Inclinado, Supino Declinado, Aberturas / Crucifixo, Flexões de Braços, Fundos para Peitoral.
  - **Costas (`back` / Costas)** (7 exercícios): Puxada Alta, Remada Curvada, Remada Unilateral, Elevações Pronadas, Elevações Supinadas, Pullover, Remada Sentada.
  - **Ombros (`shoulders` / Ombros)** (5 exercícios): Press Militar / Desenvolvimento, Elevações Laterais, Elevações Frontais, Crucifixo Invertido / Pássaro, Face Pull.
  - **Bíceps (`biceps` / Bíceps)** (4 exercícios): Curl de Bíceps, Curl Martelo, Curl Concentrado, Curl no Banco Inclinado.
  - **Tríceps (`triceps` / Tríceps)** (4 exercícios): Extensão de Tríceps à Testa, Extensão de Tríceps na Polia / Pushdown, Extensão de Tríceps Francês, Fundos entre Bancos.

- **Membros Inferiores (`lower` / Membros Inferiores)**
  - **Quadríceps (`quadriceps` / Quadríceps)** (5 exercícios): Agachamento, Afundos / Lunge, Agachamento Búlgaro, Prensa de Pernas / Leg Press, Extensão de Pernas.
  - **Isquiotibiais (`hamstrings` / Isquiotibiais)** (2 exercícios): Levantamento Terra Romeno (RDL), Flexão de Pernas / Mesa Flexora.
  - **Glúteos (`glutes` / Glúteos)** (3 exercícios): Elevação Pélvica / Hip Thrust, Ponte de Glúteos, Abdução da Anca.
  - **Gémeos (`calves` / Gémeos)** (2 exercícios): Elevação de Gémeos em Pé, Elevação de Gémeos Sentado.

- **Tronco / Core (`core` / Tronco / Core)**
  - **Abdómen e Estabilidade (`abs` / Abdómen)** (6 exercícios): Prancha Isométrica, Prancha Lateral, Crunch Abdominal, Elevação de Pernas, Roda Abdominal, Russian Twist.

---

## Ficheiros do Catálogo

- `exercises_pt.json`: Ficheiro canónico de importação em Português segundo o Schema 1.B (array puro com validação rigorosa de 9 campos).
- `exercises_en.json`: Ficheiro canónico de importação em Inglês segundo o Schema 1.B.
- `index.json`: Manifesto raiz contendo metadados do catálogo, taxonomia agrupada, contagens por grupo muscular e lista completa de exercícios.
- `catalog_pt.json`: Catálogo de compatibilidade retroativa com a app Android Neves PT Manager (mantém campos `region`, `muscleGroup`, `equipment` e adiciona `instructions` e `videoUrl`).
- `catalog_en.json`: Catálogo de compatibilidade retroativa em inglês.
- `master.json`: Fonte única da verdade normalizada com histórico de mapeamento de IDs legados (`legacyIdMapping`).
- `schema/exercises.schema.json`: JSON Schema draft 2020-12 validando estritamente os registos de exercícios.
- `schema/master.schema.json`: JSON Schema draft 2020-12 para o ficheiro `master.json`.
- `scripts/build_library.js`: Script Node.js de compilação, normalização e auditoria da biblioteca.
- `scripts/generate_catalogs.py`: Script Python 3 de exportação e sincronização a partir de `master.json`.

---

## Schema Canónico de Cada Registo

Cada entrada no ficheiro `exercises_pt.json` e `exercises_en.json` contém rigorosamente:

```json
{
  "id": "exe_chest_flat_bench_press",
  "name": "Supino Plano",
  "name_en": "Flat Bench Press",
  "regionId": "upper",
  "regionName": "Membros Superiores",
  "muscleGroupId": "chest",
  "muscleGroupName": "Peito",
  "instructions": "Deitar no banco plano com os pés bem assentes no chão e as omoplatas retraídas. Baixar a carga de forma controlada até à linha média do peito, mantendo os cotovelos a cerca de 45-75 graus do tronco, e empurrar verticalmente até à extensão quase completa dos braços.",
  "videoUrl": "https://www.youtube.com/watch?v=rT7DgCr-3pg"
}
```

---

## Compatibilidade Retroativa

1. **Android Neves PT Manager (`GymTracker`)**: Consome `catalog_pt.json` ou `catalog_en.json`. Estes ficheiros mantêm intactos os campos esperados pelo DTO Kotlin (`CatalogExercise`: `id`, `name`, `region`, `muscleGroup`, `equipment`, `videoUrl`), garantindo que a importação local em SQLite/Room ocorra sem qualquer erro de serialização ou regressão.
2. **Neves Client (Web)**: Reconhece os campos de vídeo (`videoUrl`) e instruções (`instructions`) para exibição direta ao aluno nos planos de treino partilhados via Google Drive/Sheets.
3. **Mapeamento de IDs Legados**: Os identificadores da v1 (ex.: `barbell-bench-press`, `dumbbell-bench-press`) foram unificados no movimento canónico (`exe_chest_flat_bench_press`), estando o de-para documentado em `master.json` (`legacyIdMapping`).

---

## Geração e Validação

Para regenerar todos os ficheiros via Node.js:

```bash
node scripts/build_library.js
```

Para validar a integridade de sintaxe JSON:

```bash
node -e "JSON.parse(fs.readFileSync('exercises_pt.json'))"
node -e "JSON.parse(fs.readFileSync('exercises_en.json'))"
node -e "JSON.parse(fs.readFileSync('index.json'))"
node -e "JSON.parse(fs.readFileSync('catalog_pt.json'))"
node -e "JSON.parse(fs.readFileSync('catalog_en.json'))"
node -e "JSON.parse(fs.readFileSync('master.json'))"
```
