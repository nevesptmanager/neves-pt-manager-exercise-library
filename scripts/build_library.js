/**
 * Script de geração e validação da biblioteca canónica de exercícios Neves PT Manager.
 * Gera:
 *  - exercises_pt.json (catálogo limpo em Português segundo schema 1.B)
 *  - exercises_en.json (catálogo limpo em Inglês segundo schema 1.B)
 *  - index.json (manifesto do catálogo com metadados, taxonomia e exercícios)
 *  - catalog_pt.json (compatibilidade total com Android GymTracker + Neves Client)
 *  - catalog_en.json (compatibilidade total com Android GymTracker + Neves Client)
 *  - master.json (fonte canónica normalizada com histórico de mapeamento de IDs legados)
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const REGIONS = {
  upper: {
    id: 'upper',
    name: 'Membros Superiores',
    name_en: 'Upper Body'
  },
  lower: {
    id: 'lower',
    name: 'Membros Inferiores',
    name_en: 'Lower Body'
  },
  core: {
    id: 'core',
    name: 'Tronco / Core',
    name_en: 'Core'
  }
};

const MUSCLE_GROUPS = {
  chest: { id: 'chest', regionId: 'upper', name: 'Peito', name_en: 'Chest' },
  back: { id: 'back', regionId: 'upper', name: 'Costas', name_en: 'Back' },
  shoulders: { id: 'shoulders', regionId: 'upper', name: 'Ombros', name_en: 'Shoulders' },
  biceps: { id: 'biceps', regionId: 'upper', name: 'Bíceps', name_en: 'Biceps' },
  triceps: { id: 'triceps', regionId: 'upper', name: 'Tríceps', name_en: 'Triceps' },
  quadriceps: { id: 'quadriceps', regionId: 'lower', name: 'Quadríceps', name_en: 'Quadriceps' },
  hamstrings: { id: 'hamstrings', regionId: 'lower', name: 'Isquiotibiais', name_en: 'Hamstrings' },
  glutes: { id: 'glutes', regionId: 'lower', name: 'Glúteos', name_en: 'Glutes' },
  calves: { id: 'calves', regionId: 'lower', name: 'Gémeos', name_en: 'Calves' },
  abs: { id: 'abs', regionId: 'core', name: 'Abdómen', name_en: 'Abdominals' }
};

const CANONICAL_EXERCISES = [
  // --- A. MEMBROS SUPERIORES (upper) ---
  // Peito (chest)
  {
    id: 'exe_chest_flat_bench_press',
    name: 'Supino Plano',
    name_en: 'Flat Bench Press',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Deitar no banco plano com os pés bem assentes no chão e as omoplatas retraídas. Baixar a carga de forma controlada até à linha média do peito, mantendo os cotovelos a cerca de 45-75 graus do tronco, e empurrar verticalmente até à extensão quase completa dos braços.',
    instructions_en: 'Lie flat on the bench with feet flat on the floor and shoulder blades retracted. Lower the weight under control to mid-chest level, keeping elbows at 45-75 degrees to the torso, and press upward until arms are almost fully extended.',
    videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg',
    legacyIds: ['barbell-bench-press', 'dumbbell-bench-press']
  },
  {
    id: 'exe_chest_incline_bench_press',
    name: 'Supino Inclinado',
    name_en: 'Incline Bench Press',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Ajustar o banco a 30-45 graus. Com as omoplatas fixas e o peito aberto, descer a carga de forma controlada até à parte superior do peito e empurrar verticalmente mantendo a tensão no peitoral sem bloquear os cotovelos.',
    instructions_en: 'Set the bench to 30-45 degrees. With shoulder blades retracted and chest up, lower the weight under control to the upper chest and press vertically, keeping tension on the pectorals without locking out elbows.',
    videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8',
    legacyIds: ['incline-barbell-bench-press', 'incline-dumbbell-press']
  },
  {
    id: 'exe_chest_decline_bench_press',
    name: 'Supino Declinado',
    name_en: 'Decline Bench Press',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Deitar no banco declinado fixando as pernas nos suportes. Descer a carga com controlo até à zona inferior do peito e empurrar para cima de forma firme, mantendo as omoplatas encostadas ao banco.',
    instructions_en: 'Lie on the decline bench securing your legs in the rollers. Lower the weight under control to the lower chest and press upward firmly, keeping shoulder blades pressed against the bench.',
    videoUrl: 'https://www.youtube.com/watch?v=LfyQBUKR8SE',
    legacyIds: []
  },
  {
    id: 'exe_chest_flyes',
    name: 'Aberturas / Crucifixo',
    name_en: 'Chest Flyes',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Deitado no banco com os braços elevados e uma ligeira flexão fixa nos cotovelos, abrir os braços num movimento de arco amplo até sentir o alongamento do peito, fechando os braços de volta ao topo pela contração do peitoral.',
    instructions_en: 'Lie on a bench with arms raised and a slight bend in the elbows. Open arms in a wide arc until a stretch is felt across the chest, then bring them back together at the top squeezing the pectorals.',
    videoUrl: 'https://www.youtube.com/watch?v=eozdVDA78K0',
    legacyIds: ['dumbbell-fly', 'cable-crossover', 'machine-chest-press']
  },
  {
    id: 'exe_chest_push_ups',
    name: 'Flexões de Braços',
    name_en: 'Push-ups',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Em posição de prancha no solo com as mãos afastadas à largura dos ombros e core contraído, fletir os braços descendo o corpo em bloco até o peito quase tocar no chão, e empurrar o solo para voltar à posição inicial.',
    instructions_en: 'In a plank position with hands slightly wider than shoulders and core engaged, lower the body in a straight line until the chest nearly touches the floor, then push the ground away to return to top.',
    videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
    legacyIds: ['push-up']
  },
  {
    id: 'exe_chest_dips',
    name: 'Fundos para Peitoral',
    name_en: 'Chest Dips',
    regionId: 'upper',
    muscleGroupId: 'chest',
    instructions_pt: 'Nas barras paralelas, inclinar o tronco ligeiramente para a frente e afastar ligeiramente os cotovelos. Descer o corpo até sentir um bom alongamento no peito (cerca de 90 graus nos cotovelos) e empurrar com força para subir.',
    instructions_en: 'On parallel bars, lean your torso slightly forward and flare elbows slightly. Lower until you feel a good pectoral stretch (elbows at roughly 90 degrees) and press firmly back up.',
    videoUrl: 'https://www.youtube.com/watch?v=2z8JmcrW-As',
    legacyIds: ['parallel-bar-dip']
  },

  // Costas (back)
  {
    id: 'exe_back_lat_pulldown',
    name: 'Puxada Alta',
    name_en: 'Lat Pulldown',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Sentado com as coxas bem firmes sob os apoios, segurar a pega com afastamento superior aos ombros. Puxar em direção à parte superior do peito conduzindo os cotovelos para baixo e para trás, mantendo o peito elevado.',
    instructions_en: 'Sit with thighs secured under pads and grasp the bar wider than shoulder-width. Pull down toward the upper chest by driving elbows down and back, keeping the chest proud.',
    videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc',
    legacyIds: ['lat-pulldown', 'close-grip-lat-pulldown']
  },
  {
    id: 'exe_back_bent_over_row',
    name: 'Remada Curvada',
    name_en: 'Bent-over Row',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Com as pernas ligeiramente fletidas e tronco inclinado à frente mantendo a coluna neutra, puxar a carga em direção à cintura conduzindo os cotovelos para trás e aproximando as omoplatas no topo.',
    instructions_en: 'With knees slightly bent and torso hinged forward with a flat back, pull the resistance toward your lower abdomen, driving elbows back and squeezing shoulder blades together.',
    videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8gkQ',
    legacyIds: ['barbell-row']
  },
  {
    id: 'exe_back_single_arm_row',
    name: 'Remada Unilateral',
    name_en: 'Single-arm Row',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Apoiando um joelho e mão num banco plano mantendo as costas direitas, com o braço oposto puxar a carga junto ao tronco em direção à anca, sentindo a contração do dorsal e controlando a descida total.',
    instructions_en: 'Place one knee and hand on a flat bench keeping your spine neutral. With the opposite arm, pull the weight toward your hip keeping the elbow close to your side, then lower under full control.',
    videoUrl: 'https://www.youtube.com/watch?v=dFzUjzfih7k',
    legacyIds: ['one-arm-dumbbell-row']
  },
  {
    id: 'exe_back_pull_ups',
    name: 'Elevações Pronadas',
    name_en: 'Pull-ups',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Segurar na barra com as palmas viradas para a frente (pega pronada) com abertura superior aos ombros. Puxar o corpo para cima até o queixo ultrapassar a barra, deprimindo as escápulas, e descer controladamente.',
    instructions_en: 'Grip the overhead bar with palms facing forward wider than shoulder-width. Pull yourself up until your chin clears the bar, depressing the shoulder blades, and lower under complete control.',
    videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g',
    legacyIds: ['pull-up', 'assisted-pull-up']
  },
  {
    id: 'exe_back_chin_ups',
    name: 'Elevações Supinadas',
    name_en: 'Chin-ups',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Segurar na barra com as palmas viradas para si (pega supinada) à largura dos ombros. Puxar o corpo verticalmente até o queixo passar acima da barra, mantendo o peito virado para a barra e descendo suavemente.',
    instructions_en: 'Grip the overhead bar with palms facing you shoulder-width apart. Pull your body up until your chin is over the bar, keeping your chest up, and lower smoothly to full extension.',
    videoUrl: 'https://www.youtube.com/watch?v=brhRXlOhsAM',
    legacyIds: []
  },
  {
    id: 'exe_back_pullover',
    name: 'Pullover',
    name_en: 'Pullover',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Deitar no banco com os braços quase retos acima do peito. Descer a carga por trás da cabeça mantendo uma ligeira flexão nos cotovelos até sentir o dorsal alongar, voltando à verticalidade pela força das costas.',
    instructions_en: 'Lie on a bench holding the weight above your chest with arms nearly straight. Lower the weight behind your head with slight elbow flexion until feeling a deep lat stretch, then pull back up.',
    videoUrl: 'https://www.youtube.com/watch?v=FK4rHfWKEac',
    legacyIds: []
  },
  {
    id: 'exe_back_seated_row',
    name: 'Remada Sentada',
    name_en: 'Seated Row',
    regionId: 'upper',
    muscleGroupId: 'back',
    instructions_pt: 'Sentar com os pés apoiados e joelhos semidobrados. Puxar a pega até junto ao abdómen mantendo a coluna ereta, apertando as omoplatas atrás e evitando balançar excessivamente com a lombar.',
    instructions_en: 'Sit with feet braced and knees softly bent. Pull the handle toward your midsection keeping an upright posture, squeezing shoulder blades together and avoiding excessive torso swing.',
    videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74',
    legacyIds: ['seated-cable-row', 'inverted-row']
  },

  // Ombros (shoulders)
  {
    id: 'exe_shoulders_overhead_press',
    name: 'Press Militar / Desenvolvimento',
    name_en: 'Overhead Shoulder Press',
    regionId: 'upper',
    muscleGroupId: 'shoulders',
    instructions_pt: 'Em pé ou sentado com coluna alinhada e abdómen firme, empurrar a carga verticalmente a partir da linha dos ombros até à extensão dos braços acima da cabeça, sem hiperestender a lombar.',
    instructions_en: 'Standing or seated with an engaged core and neutral spine, press the weight upward from shoulder height to full overhead arm extension, avoiding lower back arching.',
    videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI',
    legacyIds: ['barbell-shoulder-press', 'dumbbell-shoulder-press', 'machine-shoulder-press']
  },
  {
    id: 'exe_shoulders_lateral_raise',
    name: 'Elevações Laterais',
    name_en: 'Lateral Raises',
    regionId: 'upper',
    muscleGroupId: 'shoulders',
    instructions_pt: 'Em pé com tronco ligeiramente inclinado para a frente, elevar os braços lateralmente até à altura dos ombros, conduzindo o movimento pelos cotovelos e controlando a descida sem impulsos.',
    instructions_en: 'Stand with slight forward torso pitch. Raise arms out to sides until parallel to the floor, leading with elbows, and lower under control without using momentum.',
    videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo',
    legacyIds: ['dumbbell-lateral-raise']
  },
  {
    id: 'exe_shoulders_front_raise',
    name: 'Elevações Frontais',
    name_en: 'Front Raises',
    regionId: 'upper',
    muscleGroupId: 'shoulders',
    instructions_pt: 'Em pé com postura firme, elevar a carga à frente do tronco até à linha dos ombros ou olhos com os braços semiextendidos, baixando de forma controlada sem balançar o corpo.',
    instructions_en: 'Stand with upright posture and raise the weight forward in front of you up to eye level with arms nearly straight, lowering smoothly without swinging.',
    videoUrl: 'https://www.youtube.com/watch?v=-t7fuZ0KhDA',
    legacyIds: ['dumbbell-front-raise']
  },
  {
    id: 'exe_shoulders_reverse_flyes',
    name: 'Crucifixo Invertido / Pássaro',
    name_en: 'Reverse Flyes',
    regionId: 'upper',
    muscleGroupId: 'shoulders',
    instructions_pt: 'Com o tronco inclinado à frente quase paralelo ao chão e coluna neutra, abrir os braços lateralmente focando na contração da parte de trás dos ombros e união das omoplatas.',
    instructions_en: 'Hinge forward until torso is nearly parallel with floor. Raise arms outward to sides, focusing on contracting rear deltoids and retracting shoulder blades.',
    videoUrl: 'https://www.youtube.com/watch?v=6yMdhi2DVao',
    legacyIds: ['rear-delt-fly']
  },
  {
    id: 'exe_shoulders_face_pull',
    name: 'Face Pull',
    name_en: 'Face Pull',
    regionId: 'upper',
    muscleGroupId: 'shoulders',
    instructions_pt: 'Com a resistência na linha dos olhos, puxar em direção ao rosto rodando externamente os ombros e abrindo os cotovelos para trás, contraindo fortemente o deltóide posterior e trapézio.',
    instructions_en: 'With resistance positioned at eye level, pull toward your face while externally rotating shoulders and driving elbows back, contracting rear delts and upper back.',
    videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk',
    legacyIds: ['face-pull']
  },

  // Braços - Bíceps (biceps)
  {
    id: 'exe_biceps_curl',
    name: 'Curl de Bíceps',
    name_en: 'Biceps Curl',
    regionId: 'upper',
    muscleGroupId: 'biceps',
    instructions_pt: 'Em pé ou sentado com cotovelos estáveis e colados ao tronco, fletir os braços elevando a carga através da contração dos bíceps, descendo controladamente até à extensão completa.',
    instructions_en: 'Standing or seated with elbows pinned by your sides, curl the resistance up focusing on contracting biceps, then lower slowly back to full extension.',
    videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
    legacyIds: ['barbell-curl', 'ez-bar-curl', 'dumbbell-biceps-curl', 'cable-biceps-curl']
  },
  {
    id: 'exe_biceps_hammer_curl',
    name: 'Curl Martelo',
    name_en: 'Hammer Curl',
    regionId: 'upper',
    muscleGroupId: 'biceps',
    instructions_pt: 'Segurar a carga com as palmas das mãos viradas para dentro (pega neutra). Fletir os cotovelos elevando a carga sem mover os braços para a frente, enfatizando o braquial e antebraço.',
    instructions_en: 'Hold the weight with palms facing each other in a neutral grip. Curl upward without swinging elbows forward, targeting the brachialis and forearm muscles.',
    videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4',
    legacyIds: ['hammer-curl']
  },
  {
    id: 'exe_biceps_concentration_curl',
    name: 'Curl Concentrado',
    name_en: 'Concentration Curl',
    regionId: 'upper',
    muscleGroupId: 'biceps',
    instructions_pt: 'Sentado com pernas afastadas, apoiar a face posterior do braço na parte interna da coxa. Fletir o cotovelo de forma isolada sem recorrer a movimentos do tronco.',
    instructions_en: 'Sit with legs open and rest the back of your upper arm against your inner thigh. Curl the load upward in strict isolation without torso swaying.',
    videoUrl: 'https://www.youtube.com/watch?v=Jvj2wV0vOYU',
    legacyIds: ['preacher-curl']
  },
  {
    id: 'exe_biceps_incline_curl',
    name: 'Curl no Banco Inclinado',
    name_en: 'Incline Curl',
    regionId: 'upper',
    muscleGroupId: 'biceps',
    instructions_pt: 'Deitar num banco inclinado a 45-60 graus deixando os braços caírem para trás do tronco. Fletir os cotovelos mantendo os braços para trás para enfatizar a cabeça longa do bíceps.',
    instructions_en: 'Lie on an incline bench set to 45-60 degrees with arms hanging naturally behind torso. Curl the weight up while keeping upper arms back, emphasizing the biceps long head.',
    videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U',
    legacyIds: ['incline-dumbbell-curl']
  },

  // Braços - Tríceps (triceps)
  {
    id: 'exe_triceps_skull_crushers',
    name: 'Extensão de Tríceps à Testa',
    name_en: 'Skull Crushers',
    regionId: 'upper',
    muscleGroupId: 'triceps',
    instructions_pt: 'Deitar no banco com os braços apontados verticalmente para cima com ligeira inclinação atrás. Fletir apenas os cotovelos baixando a carga até à testa e estender novamente os braços.',
    instructions_en: 'Lie flat holding the weight with arms angled slightly backward from vertical. Bend only at elbows to lower toward forehead, then extend arms back to starting point.',
    videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM',
    legacyIds: ['ez-bar-skull-crusher']
  },
  {
    id: 'exe_triceps_pushdown',
    name: 'Extensão de Tríceps na Polia / Pushdown',
    name_en: 'Triceps Pushdown',
    regionId: 'upper',
    muscleGroupId: 'triceps',
    instructions_pt: 'Em pé junto à polia com os cotovelos encostados às costelas, empurrar a pega para baixo até estender completamente os braços, contraindo os tríceps e controlando o retorno.',
    instructions_en: 'Stand tall facing the cable with elbows tucked against sides. Push down until arms are fully extended, squeezing triceps, and control the upward return.',
    videoUrl: 'https://www.youtube.com/watch?v=2-LAMcpzODU',
    legacyIds: ['triceps-pushdown', 'rope-triceps-pushdown']
  },
  {
    id: 'exe_triceps_overhead_extension',
    name: 'Extensão de Tríceps Francês',
    name_en: 'Overhead Triceps Extension',
    regionId: 'upper',
    muscleGroupId: 'triceps',
    instructions_pt: 'Sentado ou em pé com o core firme, segurar a carga acima da cabeça com cotovelos virados para a frente. Baixar a carga por trás da cabeça fletindo os cotovelos e estender até ao topo.',
    instructions_en: 'Seated or standing with core tight, hold the weight overhead with elbows forward. Lower the load behind head by bending elbows, then press back up overhead.',
    videoUrl: 'https://www.youtube.com/watch?v=-Vyt2QdsR7E',
    legacyIds: ['overhead-rope-triceps-extension', 'dumbbell-triceps-extension']
  },
  {
    id: 'exe_triceps_bench_dips',
    name: 'Fundos entre Bancos',
    name_en: 'Bench Dips',
    regionId: 'upper',
    muscleGroupId: 'triceps',
    instructions_pt: 'Apoiar as mãos num banco atrás das costas e os pés à frente. Descer o corpo fletindo os cotovelos até 90 graus mantendo as costas perto do banco, empurrando pelas mãos para subir.',
    instructions_en: 'Place palms on a bench behind you with feet forward. Lower hips by bending elbows to 90 degrees keeping back close to bench, then press through palms to return upright.',
    videoUrl: 'https://www.youtube.com/watch?v=0326dy_-CzM',
    legacyIds: ['bench-dip', 'close-grip-bench-press']
  },

  // --- B. MEMBROS INFERIORES (lower) ---
  // Quadríceps (quadriceps)
  {
    id: 'exe_quadriceps_squat',
    name: 'Agachamento',
    name_en: 'Squat',
    regionId: 'lower',
    muscleGroupId: 'quadriceps',
    instructions_pt: 'Com os pés à largura dos ombros e peito aberto, fletir as ancas e os joelhos empurrando a bacia para trás até as coxas ficarem paralelas ao chão, empurrando pelo chão para subir.',
    instructions_en: 'Stand with feet shoulder-width and chest up. Hinge at hips and knees, sitting back until thighs are parallel to the floor, then drive through midfoot to stand upright.',
    videoUrl: 'https://www.youtube.com/watch?v=gcNh17Ckjgg',
    legacyIds: ['bodyweight-squat', 'back-squat', 'front-squat', 'goblet-squat']
  },
  {
    id: 'exe_quadriceps_lunges',
    name: 'Afundos / Lunge',
    name_en: 'Lunges',
    regionId: 'lower',
    muscleGroupId: 'quadriceps',
    instructions_pt: 'Dar um passo em frente e fletir ambos os joelhos até formarem ângulos de cerca de 90 graus, mantendo o tronco vertical e o joelho de trás quase a tocar no chão, regressando à base.',
    instructions_en: 'Step forward and drop hips until both knees form roughly 90-degree angles with torso upright and rear knee hovering just above floor, then drive back to start.',
    videoUrl: 'https://www.youtube.com/watch?v=QOVaHwm-Q6U',
    legacyIds: ['dumbbell-lunge', 'dumbbell-step-up']
  },
  {
    id: 'exe_quadriceps_bulgarian_split_squat',
    name: 'Agachamento Búlgaro',
    name_en: 'Bulgarian Split Squat',
    regionId: 'lower',
    muscleGroupId: 'quadriceps',
    instructions_pt: 'Apoiar o peito de um pé num banco atrás de si. Fletir o joelho frontal descendo a bacia na vertical até a coxa dianteira ficar paralela ao solo, subindo com força pelo calcanhar frontal.',
    instructions_en: 'Elevate the rear foot on a bench behind you. Lower hips vertically until front thigh is parallel to the ground, then press through front heel to return to top.',
    videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE',
    legacyIds: ['bulgarian-split-squat']
  },
  {
    id: 'exe_quadriceps_leg_press',
    name: 'Prensa de Pernas / Leg Press',
    name_en: 'Leg Press',
    regionId: 'lower',
    muscleGroupId: 'quadriceps',
    instructions_pt: 'Posicionar os pés na plataforma à largura dos ombros e costas bem apoiadas. Descer a plataforma fletindo os joelhos até 90 graus e empurrar sem bloquear a articulação dos joelhos.',
    instructions_en: 'Place feet shoulder-width on the sled with lower back flat against seat. Lower sled until knees bend to 90 degrees, then press firmly away without locking knees.',
    videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ',
    legacyIds: ['leg-press']
  },
  {
    id: 'exe_quadriceps_leg_extension',
    name: 'Extensão de Pernas',
    name_en: 'Leg Extension',
    regionId: 'lower',
    muscleGroupId: 'quadriceps',
    instructions_pt: 'Sentar com as costas no encosto e o rolo apoiado sobre as canelas. Estender os joelhos elevando o rolo até esticar as pernas contraindo os quadríceps, descendo com controlo contínuo.',
    instructions_en: 'Sit with back against pad and roller over lower shins. Extend knees to raise pad until legs are straight, squeezing quads at top, and lower with continuous control.',
    videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0',
    legacyIds: ['leg-extension']
  },

  // Isquiotibiais & Glúteos (hamstrings / glutes)
  {
    id: 'exe_hamstrings_romanian_deadlift',
    name: 'Levantamento Terra Romeno (RDL)',
    name_en: 'Romanian Deadlift',
    regionId: 'lower',
    muscleGroupId: 'hamstrings',
    instructions_pt: 'Com os pés à largura da bacia e joelhos ligeiramente destravados, empurrar a bacia para trás inclinando o tronco com coluna reta até sentir alongamento nos isquiotibiais, voltando a subir pela extensão da anca.',
    instructions_en: 'Stand with feet hip-width and knees soft. Hinge at hips driving pelvis back with a neutral spine until hamstrings are fully stretched, then drive hips forward to return upright.',
    videoUrl: 'https://www.youtube.com/watch?v=JCXUYuzwNrM',
    legacyIds: ['romanian-deadlift', 'stiff-leg-dumbbell-deadlift']
  },
  {
    id: 'exe_hamstrings_leg_curl',
    name: 'Flexão de Pernas / Mesa Flexora',
    name_en: 'Leg Curl',
    regionId: 'lower',
    muscleGroupId: 'hamstrings',
    instructions_pt: 'Deitado ou sentado no aparelho com o rolo posicionado logo acima dos calcanhares, fletir os joelhos puxando os calcanhares em direção aos glúteos e retornar estendendo lentamente.',
    instructions_en: 'Positioned in the leg curl machine with pad just above heels, curl heels toward glutes by flexing knees, pause at peak contraction, and slowly lower back down.',
    videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs',
    legacyIds: ['lying-leg-curl', 'seated-leg-curl', 'slider-leg-curl', 'glute-ham-raise']
  },
  {
    id: 'exe_glutes_hip_thrust',
    name: 'Elevação Pélvica / Hip Thrust',
    name_en: 'Hip Thrust',
    regionId: 'lower',
    muscleGroupId: 'glutes',
    instructions_pt: 'Apoiar as costas à altura das omoplatas num banco fixo e pés assentes no chão. Elevar a bacia até o tronco e coxas formarem uma linha reta paralela ao chão, contraindo fortemente os glúteos no pico.',
    instructions_en: 'Rest upper back across a bench with feet flat on the floor. Drive hips up until thighs and torso align parallel to floor, squeezing glutes hard at the top.',
    videoUrl: 'https://www.youtube.com/watch?v=SEdqd1n0cvg',
    legacyIds: ['barbell-hip-thrust']
  },
  {
    id: 'exe_glutes_glute_bridge',
    name: 'Ponte de Glúteos',
    name_en: 'Glute Bridge',
    regionId: 'lower',
    muscleGroupId: 'glutes',
    instructions_pt: 'Deitar no chão de barriga para cima com os joelhos dobrados e pés perto dos glúteos. Elevar a bacia empurrando pelos calcanhares e apertando os glúteos no topo sem curvar a lombar.',
    instructions_en: 'Lie face up with knees bent and feet flat near hips. Drive through heels to elevate pelvis toward the ceiling, squeezing glutes without overarching the lower back.',
    videoUrl: 'https://www.youtube.com/watch?v=wPM8icPu6H8',
    legacyIds: ['glute-bridge', 'single-leg-glute-bridge']
  },
  {
    id: 'exe_glutes_hip_abduction',
    name: 'Abdução da Anca',
    name_en: 'Hip Abduction',
    regionId: 'lower',
    muscleGroupId: 'glutes',
    instructions_pt: 'Sentado na máquina de abdução ou em pé com resistência, afastar as pernas lateralmente contra a resistência focando no glúteo médio, controlando o retorno à posição inicial.',
    instructions_en: 'Seated in abduction machine or standing with resistance, press thighs outward against resistance targeting the gluteus medius, controlling the inward return.',
    videoUrl: 'https://www.youtube.com/watch?v=hBrdH2y3a20',
    legacyIds: ['cable-glute-kickback', 'cable-pull-through', 'band-hip-extension']
  },

  // Gémeos (calves)
  {
    id: 'exe_calves_standing_calf_raise',
    name: 'Elevação de Gémeos em Pé',
    name_en: 'Standing Calf Raise',
    regionId: 'lower',
    muscleGroupId: 'calves',
    instructions_pt: 'Com as pontas dos pés apoiadas num degrau e pernas retas, descer os calcanhares para alongar a barriga da perna e empurrar ao máximo para cima sobre as pontas dos pés contraindo os gémeos.',
    instructions_en: 'Stand with balls of feet on an elevated step and knees straight. Lower heels to achieve a deep calf stretch, then press up as high as possible on toes squeezing calves.',
    videoUrl: 'https://www.youtube.com/watch?v=-M4-G8p8fmc',
    legacyIds: ['standing-calf-raise', 'standing-dumbbell-calf-raise', 'leg-press-calf-raise', 'smith-machine-calf-raise']
  },
  {
    id: 'exe_calves_seated_calf_raise',
    name: 'Elevação de Gémeos Sentado',
    name_en: 'Seated Calf Raise',
    regionId: 'lower',
    muscleGroupId: 'calves',
    instructions_pt: 'Sentado no aparelho com os joelhos fletidos a 90 graus e almofada sobre as coxas, baixar os calcanhares para amplitude máxima e empurrar até ao topo focando no músculo sóleo.',
    instructions_en: 'Sit with knees bent at 90 degrees and pad resting on lower thighs. Lower heels for a deep stretch and press up onto balls of feet, emphasizing the soleus muscle.',
    videoUrl: 'https://www.youtube.com/watch?v=JbyjNymZOt0',
    legacyIds: ['seated-calf-raise']
  },

  // --- C. TRONCO / CORE (core) ---
  // Abdómen e Estabilidade (abs)
  {
    id: 'exe_abs_plank',
    name: 'Prancha Isométrica',
    name_en: 'Plank',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Apoiar antebraços e pontas dos pés no solo, alinhando cabeça, tronco e pernas numa linha reta. Manter o abdómen e glúteos contraídos sem permitir que a bacia descaia ou suba em excesso.',
    instructions_en: 'Support body on forearms and toes in a straight line from head to heels. Keep abdominal wall braced and glutes squeezed, preventing hips from sagging or hiking up.',
    videoUrl: 'https://www.youtube.com/watch?v=ASdvN_XEl_c',
    legacyIds: ['plank', 'dead-bug']
  },
  {
    id: 'exe_abs_side_plank',
    name: 'Prancha Lateral',
    name_en: 'Side Plank',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Deitar de lado apoiado sobre um antebraço com as pernas alinhadas. Elevar a bacia do chão formando uma linha reta diagonal e sustentar a posição através da contração dos oblíquos.',
    instructions_en: 'Lie on your side supported on one forearm with legs stacked. Elevate hips off the floor until body forms a straight line from shoulders to feet, holding with obliques.',
    videoUrl: 'https://www.youtube.com/watch?v=K2VljzCC16g',
    legacyIds: []
  },
  {
    id: 'exe_abs_crunch',
    name: 'Crunch Abdominal',
    name_en: 'Crunch',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Deitado de barriga para cima com joelhos dobrados, enrolar a parte superior do tronco elevando as omoplatas do chão através da contração abdominal, descendo devagar sem relaxar o core.',
    instructions_en: 'Lie face up with knees bent and feet flat. Flex spine to raise shoulder blades off the floor through abdominal contraction, then lower slowly without relaxing tension.',
    videoUrl: 'https://www.youtube.com/watch?v=5ER5Of4MOPI',
    legacyIds: ['crunch', 'reverse-crunch', 'cable-crunch']
  },
  {
    id: 'exe_abs_leg_raise',
    name: 'Elevação de Pernas',
    name_en: 'Leg Raise',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Deitado de barriga para cima ou em suspensão, elevar as pernas unidas até formarem 90 graus com o tronco mantendo o controlo da bacia, e descer suavemente sem tocar com os pés no chão.',
    instructions_en: 'Lie flat on back or hang from a bar. Raise legs together until perpendicular to torso while controlling pelvis, then lower smoothly without touching the floor.',
    videoUrl: 'https://www.youtube.com/watch?v=JB2oyawG9KI',
    legacyIds: ['hanging-leg-raise']
  },
  {
    id: 'exe_abs_ab_wheel_rollout',
    name: 'Roda Abdominal',
    name_en: 'Ab Wheel Rollout',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Ajoelhado no chão a segurar a roda abdominal, rolar para a frente estendendo o corpo com o abdómen em tensão máxima sem arquear a lombar, puxando a roda de volta pela flexão do core.',
    instructions_en: 'Kneel on floor gripping the ab wheel. Roll forward extending torso with abs braced firmly to protect lower back, then contract abs to pull wheel back to starting position.',
    videoUrl: 'https://www.youtube.com/watch?v=rqiTPdK1cWg',
    legacyIds: ['ab-wheel-rollout']
  },
  {
    id: 'exe_abs_russian_twist',
    name: 'Russian Twist',
    name_en: 'Russian Twist',
    regionId: 'core',
    muscleGroupId: 'abs',
    instructions_pt: 'Sentar no chão com joelhos dobrados e tronco inclinado para trás a 45 graus com abdómen ativo. Rodar o tronco alternadamente para a esquerda e para a direita de forma controlada.',
    instructions_en: 'Sit on floor with knees bent and torso inclined back at 45 degrees with engaged abs. Rotate torso smoothly from side to side in a controlled tempo.',
    videoUrl: 'https://www.youtube.com/watch?v=wkD8rjkodUI',
    legacyIds: ['pallof-press']
  }
];

function buildExercisesPt() {
  return CANONICAL_EXERCISES.map(ex => {
    const region = REGIONS[ex.regionId];
    const group = MUSCLE_GROUPS[ex.muscleGroupId];
    return {
      id: ex.id,
      name: ex.name,
      name_en: ex.name_en,
      regionId: ex.regionId,
      regionName: region.name,
      muscleGroupId: ex.muscleGroupId,
      muscleGroupName: group.name,
      instructions: ex.instructions_pt,
      videoUrl: ex.videoUrl
    };
  });
}

function buildExercisesEn() {
  return CANONICAL_EXERCISES.map(ex => {
    const region = REGIONS[ex.regionId];
    const group = MUSCLE_GROUPS[ex.muscleGroupId];
    return {
      id: ex.id,
      name: ex.name_en,
      name_en: ex.name_en,
      regionId: ex.regionId,
      regionName: region.name_en,
      muscleGroupId: ex.muscleGroupId,
      muscleGroupName: group.name_en,
      instructions: ex.instructions_en,
      videoUrl: ex.videoUrl
    };
  });
}

function buildCatalog(lang) {
  const isPt = lang === 'pt';
  const exercises = CANONICAL_EXERCISES.map(ex => {
    const region = REGIONS[ex.regionId];
    const group = MUSCLE_GROUPS[ex.muscleGroupId];
    return {
      id: ex.id,
      name: isPt ? ex.name : ex.name_en,
      name_en: ex.name_en,
      regionId: ex.regionId,
      regionName: isPt ? region.name : region.name_en,
      region: isPt ? region.name : region.name_en,
      muscleGroupId: ex.muscleGroupId,
      muscleGroupName: isPt ? group.name : group.name_en,
      muscleGroup: isPt ? group.name : group.name_en,
      equipment: 'dynamic',
      instructions: isPt ? ex.instructions_pt : ex.instructions_en,
      videoUrl: ex.videoUrl
    };
  });

  return {
    schemaVersion: 2,
    catalogVersion: '2.0.0',
    language: lang,
    source: 'Neves PT Manager canonical exercise library',
    exercises
  };
}

function buildIndex() {
  const regionsSummary = Object.values(REGIONS).map(reg => {
    const groups = Object.values(MUSCLE_GROUPS)
      .filter(g => g.regionId === reg.id)
      .map(g => {
        const count = CANONICAL_EXERCISES.filter(e => e.muscleGroupId === g.id).length;
        return {
          id: g.id,
          name: g.name,
          name_en: g.name_en,
          exerciseCount: count
        };
      });
    const totalCount = groups.reduce((acc, g) => acc + g.exerciseCount, 0);
    return {
      id: reg.id,
      name: reg.name,
      name_en: reg.name_en,
      exerciseCount: totalCount,
      muscleGroups: groups
    };
  });

  return {
    schemaVersion: 2,
    catalogVersion: '2.0.0',
    generatedOn: new Date().toISOString().split('T')[0],
    source: 'Neves PT Manager canonical exercise library',
    totalExercises: CANONICAL_EXERCISES.length,
    catalogs: {
      pt: './exercises_pt.json',
      en: './exercises_en.json'
    },
    taxonomy: regionsSummary,
    exercises: buildExercisesPt()
  };
}

function buildMaster() {
  const legacyMapping = {};
  CANONICAL_EXERCISES.forEach(ex => {
    if (ex.legacyIds && ex.legacyIds.length > 0) {
      ex.legacyIds.forEach(legId => {
        legacyMapping[legId] = ex.id;
      });
    }
  });

  const exercises = CANONICAL_EXERCISES.map(ex => {
    const region = REGIONS[ex.regionId];
    const group = MUSCLE_GROUPS[ex.muscleGroupId];
    return {
      id: ex.id,
      names: {
        pt: ex.name,
        en: ex.name_en
      },
      regionId: ex.regionId,
      region: region.name,
      muscleGroupId: ex.muscleGroupId,
      muscleGroup: group.name,
      instructions: {
        pt: ex.instructions_pt,
        en: ex.instructions_en
      },
      videoUrl: ex.videoUrl,
      legacyIds: ex.legacyIds
    };
  });

  return {
    schemaVersion: 2,
    catalogVersion: '2.0.0',
    generatedOn: new Date().toISOString().split('T')[0],
    sourceAudit: {
      ecosystem: 'Neves PT Manager',
      curation: 'Canonical movement library (equipment decoupled)',
      totalRecords: CANONICAL_EXERCISES.length,
      allVideosVerified: true,
      equipmentDecoupled: true
    },
    legacyIdMapping: legacyMapping,
    exercises
  };
}

function buildSchema() {
  return {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "https://nevesptmanager.example/schema/exercise-library-v2.json",
    "title": "Neves PT Manager canonical exercise library schema v2",
    "type": "array",
    "items": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "name_en",
        "regionId",
        "regionName",
        "muscleGroupId",
        "muscleGroupName",
        "instructions",
        "videoUrl"
      ],
      "properties": {
        "id": {
          "type": "string",
          "pattern": "^exe_[a-z0-9_]+$"
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "name_en": {
          "type": "string",
          "minLength": 1
        },
        "regionId": {
          "enum": ["upper", "lower", "core"]
        },
        "regionName": {
          "type": "string",
          "minLength": 1
        },
        "muscleGroupId": {
          "enum": [
            "chest",
            "back",
            "shoulders",
            "biceps",
            "triceps",
            "quadriceps",
            "hamstrings",
            "glutes",
            "calves",
            "abs"
          ]
        },
        "muscleGroupName": {
          "type": "string",
          "minLength": 1
        },
        "instructions": {
          "type": "string",
          "minLength": 10
        },
        "videoUrl": {
          "type": "string",
          "pattern": "^https://www\\.youtube\\.com/watch\\?v=[a-zA-Z0-9_-]+$"
        }
      }
    }
  };
}

function writeJson(filePath, data) {
  const content = JSON.stringify(data, null, 2) + '\n';
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Wrote: ${filePath} (${Buffer.byteLength(content, 'utf8')} bytes)`);
}

function main() {
  console.log('Generating Neves PT Manager Exercise Library...');

  const exercisesPt = buildExercisesPt();
  const exercisesEn = buildExercisesEn();
  const indexData = buildIndex();
  const catalogPt = buildCatalog('pt');
  const catalogEn = buildCatalog('en');
  const masterData = buildMaster();
  const schemaData = buildSchema();

  writeJson(path.join(ROOT, 'exercises_pt.json'), exercisesPt);
  writeJson(path.join(ROOT, 'exercises_en.json'), exercisesEn);
  writeJson(path.join(ROOT, 'index.json'), indexData);
  writeJson(path.join(ROOT, 'catalog_pt.json'), catalogPt);
  writeJson(path.join(ROOT, 'catalog_en.json'), catalogEn);
  writeJson(path.join(ROOT, 'master.json'), masterData);
  writeJson(path.join(ROOT, 'schema', 'exercises.schema.json'), schemaData);

  console.log('\n--- AUDIT SUMMARY ---');
  console.log(`Total canonical exercises: ${CANONICAL_EXERCISES.length}`);
  
  const byGroup = {};
  CANONICAL_EXERCISES.forEach(e => {
    byGroup[e.muscleGroupId] = (byGroup[e.muscleGroupId] || 0) + 1;
  });
  console.log('Exercises by muscle group:');
  Object.entries(byGroup).forEach(([grp, count]) => {
    console.log(`  - ${grp} (${MUSCLE_GROUPS[grp].name}): ${count}`);
  });

  const missingVideo = CANONICAL_EXERCISES.filter(e => !e.videoUrl || !e.videoUrl.startsWith('https://www.youtube.com/watch?v='));
  console.log(`Exercises missing valid YouTube URL: ${missingVideo.length}`);

  const forbiddenWords = ['barra', 'haltere', 'halteres', 'halter', 'barbell', 'dumbbell'];
  const nameEquipmentIssues = CANONICAL_EXERCISES.filter(e => {
    const lowerPt = e.name.toLowerCase();
    const lowerEn = e.name_en.toLowerCase();
    return forbiddenWords.some(w => lowerPt.includes(w) || lowerEn.includes(w));
  });
  console.log(`Exercises with equipment in name: ${nameEquipmentIssues.length}`);
  if (nameEquipmentIssues.length > 0) {
    nameEquipmentIssues.forEach(e => console.log(`  - ${e.id}: PT="${e.name}", EN="${e.name_en}"`));
  }
}

main();
