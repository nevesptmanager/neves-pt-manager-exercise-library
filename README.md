# Neves PT Manager — Biblioteca externa de exercícios

Primeira curadoria bilingue (PT/EN) para futura importação no Neves PT Manager. O pacote contém 77 exercícios de força comuns em treino presencial, organizados segundo a hierarquia atual do app:

- `Membros Superiores` → Peito, Costas, Ombros, Bíceps, Tríceps
- `Membros Inferiores` → Quadríceps, Isquiotibiais, Glúteos, Gémeos
- `Core` → Abdómen, Lombar
- `Outros` → fallback reservado

## Conteúdo

- `master.json`: fonte normalizada e independente do idioma de apresentação.
- `catalog_pt.json`: catálogo de importação em português.
- `catalog_en.json`: catálogo de importação em inglês.
- `scripts/generate_catalogs.py`: regenera os catálogos a partir do master.
- `scripts/build_master.py`: reproduz a curadoria a partir do JSON original e confirma os registos de origem.
- `schema/master.schema.json`: contrato do master.
- `LICENSE` e `NOTICE.md`: licença, origem e limites da reutilização.

Não são incluídos imagens, vídeos, caminhos de imagens ou instruções do dataset original. Todos os `videoUrl` estão a `null` para curadoria manual posterior.

## Schema resumido

Cada elemento de `master.json` tem:

```json
{
  "id": "barbell-bench-press",
  "names": { "pt": "Supino com Barra", "en": "Barbell Bench Press" },
  "region": "Membros Superiores",
  "muscleGroup": "Peito",
  "equipment": "barbell",
  "videoUrl": null,
  "source": {
    "dataset": "Free Exercise DB",
    "exerciseId": "Barbell_Bench_Press_-_Medium_Grip",
    "exerciseName": "Barbell Bench Press - Medium Grip"
  }
}
```

`id` é a chave técnica estável: não deve ser traduzida nem derivada novamente do nome visível. Os catálogos localizados mantêm o mesmo `id`.

## Gerar os catálogos

Requer Python 3.9 ou superior e não usa dependências externas:

```text
python scripts/generate_catalogs.py master.json .
```

Para reproduzir/auditar o master a partir de uma cópia do dataset original:

```text
python scripts/build_master.py caminho/para/exercises.json master.json
python scripts/generate_catalogs.py master.json .
```

O `sourceSha256` no master identifica exatamente a cópia de `dist/exercises.json` auditada nesta versão.

## Contrato sugerido para “Importar biblioteca”

O botão futuro deverá:

1. escolher `catalog_pt.json` ou `catalog_en.json` segundo o idioma escolhido pelo utilizador;
2. validar `schemaVersion` antes de ler os exercícios;
3. usar `id` como chave de idempotência, evitando duplicar o mesmo exercício em importações repetidas;
4. criar/procurar primeiro a região, depois o grupo muscular e por fim o exercício;
5. aplicar `Outros` se uma região ou grupo futuro não for reconhecido;
6. preservar exercícios personalizados e nunca os apagar durante a importação;
7. apresentar um resumo antes de gravar: novos, já existentes, conflitos e ignorados;
8. tratar `videoUrl: null` como ausência de vídeo, não como erro.

Os nomes de região e grupo do catálogo PT coincidem com os defaults indicados para o app. No catálogo EN, esses rótulos são localizados, mas os IDs dos exercícios permanecem iguais.

## Política de curadoria v1

Foram preferidos exercícios reconhecíveis, ensináveis e frequentes em ginásios, cobrindo equipamento comum. Foram excluídas variantes quase duplicadas, movimentos competitivos/olímpicos, opções demasiado especializadas e media. Um exercício pode envolver vários músculos, mas ocupa um único grupo principal para respeitar a hierarquia atual.

## Atualizações

- Acrescentar ou corrigir nomes no `CURATED` de `scripts/build_master.py`.
- Manter IDs existentes, mesmo que o nome seja melhorado.
- Subir `catalogVersion` para mudanças de conteúdo e `schemaVersion` apenas para mudanças incompatíveis de estrutura.
- Só preencher `videoUrl` após verificação humana de autoria, estabilidade e adequação técnica.

