# Auditoria da Biblioteca de Exercícios Neves PT Manager

## 1. Auditoria da Curadoria v2.0.0 (Desacoplamento de Equipamento e Vídeos Técnicos)

- **Data da refatoração**: 2026-09-25
- **Regime**: Refatoração canónica e desacoplamento de equipamento
- **Total de exercícios canónicos**: 44
- **Cobertura de grupos musculares**: 10 grupos (Peito: 6, Costas: 7, Ombros: 5, Bíceps: 4, Tríceps: 4, Quadríceps: 5, Isquiotibiais: 2, Glúteos: 3, Gémeos: 2, Abdómen: 6)
- **Cobertura de regiões anatómicas**: 3 regiões (`upper` / Membros Superiores: 26, `lower` / Membros Inferiores: 12, `core` / Tronco / Core: 6)
- **Taxa de preenchimento de vídeos**: 100% (44 / 44 exercícios com ligações válidas ao YouTube no formato `https://www.youtube.com/watch?v=...`)
- **Higienização de equipamentos**: 100% dos títulos limpos de referências fixas a implementos (como "com Barra", "com Halteres", "na Máquina"), permitindo seleção dinâmica na prescrição do PT.
- **Instruções técnicas**: 100% dos registos com orientações de execução, postura e segurança em Português e Inglês.

### Mapeamento de IDs Legados (v1.0.0 -> v2.0.0)

| ID Legado (v1) | ID Canónico (v2) | Exercício Canónico |
|---|---|---|
| `barbell-bench-press` | `exe_chest_flat_bench_press` | Supino Plano |
| `dumbbell-bench-press` | `exe_chest_flat_bench_press` | Supino Plano |
| `incline-barbell-bench-press` | `exe_chest_incline_bench_press` | Supino Inclinado |
| `incline-dumbbell-press` | `exe_chest_incline_bench_press` | Supino Inclinado |
| *(novo)* | `exe_chest_decline_bench_press` | Supino Declinado |
| `dumbbell-fly`, `cable-crossover`, `machine-chest-press` | `exe_chest_flyes` | Aberturas / Crucifixo |
| `push-up` | `exe_chest_push_ups` | Flexões de Braços |
| `parallel-bar-dip` | `exe_chest_dips` | Fundos para Peitoral |
| `lat-pulldown`, `close-grip-lat-pulldown` | `exe_back_lat_pulldown` | Puxada Alta |
| `barbell-row` | `exe_back_bent_over_row` | Remada Curvada |
| `one-arm-dumbbell-row` | `exe_back_single_arm_row` | Remada Unilateral |
| `pull-up`, `assisted-pull-up` | `exe_back_pull_ups` | Elevações Pronadas |
| *(novo)* | `exe_back_chin_ups` | Elevações Supinadas |
| *(novo)* | `exe_back_pullover` | Pullover |
| `seated-cable-row`, `inverted-row` | `exe_back_seated_row` | Remada Sentada |
| `barbell-shoulder-press`, `dumbbell-shoulder-press`, `machine-shoulder-press` | `exe_shoulders_overhead_press` | Press Militar / Desenvolvimento |
| `dumbbell-lateral-raise` | `exe_shoulders_lateral_raise` | Elevações Laterais |
| `dumbbell-front-raise` | `exe_shoulders_front_raise` | Elevações Frontais |
| `rear-delt-fly` | `exe_shoulders_reverse_flyes` | Crucifixo Invertido / Pássaro |
| `face-pull` | `exe_shoulders_face_pull` | Face Pull |
| `barbell-curl`, `ez-bar-curl`, `dumbbell-biceps-curl`, `cable-biceps-curl` | `exe_biceps_curl` | Curl de Bíceps |
| `hammer-curl` | `exe_biceps_hammer_curl` | Curl Martelo |
| `preacher-curl` | `exe_biceps_concentration_curl` | Curl Concentrado |
| `incline-dumbbell-curl` | `exe_biceps_incline_curl` | Curl no Banco Inclinado |
| `ez-bar-skull-crusher` | `exe_triceps_skull_crushers` | Extensão de Tríceps à Testa |
| `triceps-pushdown`, `rope-triceps-pushdown` | `exe_triceps_pushdown` | Extensão de Tríceps na Polia / Pushdown |
| `overhead-rope-triceps-extension`, `dumbbell-triceps-extension` | `exe_triceps_overhead_extension` | Extensão de Tríceps Francês |
| `bench-dip`, `close-grip-bench-press` | `exe_triceps_bench_dips` | Fundos entre Bancos |
| `bodyweight-squat`, `back-squat`, `front-squat`, `goblet-squat` | `exe_quadriceps_squat` | Agachamento |
| `dumbbell-lunge`, `dumbbell-step-up` | `exe_quadriceps_lunges` | Afundos / Lunge |
| `bulgarian-split-squat` | `exe_quadriceps_bulgarian_split_squat` | Agachamento Búlgaro |
| `leg-press` | `exe_quadriceps_leg_press` | Prensa de Pernas / Leg Press |
| `leg-extension` | `exe_quadriceps_leg_extension` | Extensão de Pernas |
| `romanian-deadlift`, `stiff-leg-dumbbell-deadlift` | `exe_hamstrings_romanian_deadlift` | Levantamento Terra Romeno (RDL) |
| `lying-leg-curl`, `seated-leg-curl`, `slider-leg-curl`, `glute-ham-raise` | `exe_hamstrings_leg_curl` | Flexão de Pernas / Mesa Flexora |
| `barbell-hip-thrust` | `exe_glutes_hip_thrust` | Elevação Pélvica / Hip Thrust |
| `glute-bridge`, `single-leg-glute-bridge` | `exe_glutes_glute_bridge` | Ponte de Glúteos |
| `cable-glute-kickback`, `cable-pull-through`, `band-hip-extension` | `exe_glutes_hip_abduction` | Abdução da Anca |
| `standing-calf-raise`, `standing-dumbbell-calf-raise`, `leg-press-calf-raise`, `smith-machine-calf-raise` | `exe_calves_standing_calf_raise` | Elevação de Gémeos em Pé |
| `seated-calf-raise` | `exe_calves_seated_calf_raise` | Elevação de Gémeos Sentado |
| `plank`, `dead-bug` | `exe_abs_plank` | Prancha Isométrica |
| *(novo)* | `exe_abs_side_plank` | Prancha Lateral |
| `crunch`, `reverse-crunch`, `cable-crunch` | `exe_abs_crunch` | Crunch Abdominal |
| `hanging-leg-raise` | `exe_abs_leg_raise` | Elevação de Pernas |
| `ab-wheel-rollout` | `exe_abs_ab_wheel_rollout` | Roda Abdominal |
| `pallof-press` | `exe_abs_russian_twist` | Russian Twist |

---

## 2. Auditoria Histórica da Curadoria v1.0.0

- Repositório inicial de referência: `yuhonas/free-exercise-db`
- Ficheiro inicial: `dist/exercises.json`
- Data de obtenção inicial: 2026-08-24
- Total auditado v1: 77 registos com equipamento fixo nos títulos.
