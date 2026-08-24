#!/usr/bin/env python3
"""Build the curated master from Free Exercise DB without copying media or instructions."""
import argparse, hashlib, json
from datetime import date
from pathlib import Path

CURATED = [
('barbell-bench-press','Barbell Bench Press - Medium Grip','Supino com Barra','Barbell Bench Press','Membros Superiores','Peito','barbell'),
('dumbbell-bench-press','Dumbbell Bench Press','Supino com Halteres','Dumbbell Bench Press','Membros Superiores','Peito','dumbbell'),
('incline-barbell-bench-press','Barbell Incline Bench Press - Medium Grip','Supino Inclinado com Barra','Incline Barbell Bench Press','Membros Superiores','Peito','barbell'),
('incline-dumbbell-press','Incline Dumbbell Press','Supino Inclinado com Halteres','Incline Dumbbell Press','Membros Superiores','Peito','dumbbell'),
('dumbbell-fly','Dumbbell Flyes','Aberturas com Halteres','Dumbbell Fly','Membros Superiores','Peito','dumbbell'),
('cable-crossover','Cable Crossover','Crossover no Cabo','Cable Crossover','Membros Superiores','Peito','cable'),
('machine-chest-press','Machine Bench Press','Press de Peito na Máquina','Machine Chest Press','Membros Superiores','Peito','machine'),
('push-up','Pushups','Flexões','Push-Up','Membros Superiores','Peito','bodyweight'),
('assisted-pull-up','Band Assisted Pull-Up','Elevações Assistidas','Assisted Pull-Up','Membros Superiores','Costas','resistance band'),
('pull-up','Pullups','Elevações','Pull-Up','Membros Superiores','Costas','bodyweight'),
('lat-pulldown','Wide-Grip Lat Pulldown','Puxada na Polia Alta','Lat Pulldown','Membros Superiores','Costas','cable'),
('close-grip-lat-pulldown','Close-Grip Front Lat Pulldown','Puxada Fechada na Polia Alta','Close-Grip Lat Pulldown','Membros Superiores','Costas','cable'),
('barbell-row','Bent Over Barbell Row','Remada com Barra','Barbell Row','Membros Superiores','Costas','barbell'),
('one-arm-dumbbell-row','One-Arm Dumbbell Row','Remada Unilateral com Haltere','One-Arm Dumbbell Row','Membros Superiores','Costas','dumbbell'),
('seated-cable-row','Seated Cable Rows','Remada Sentada no Cabo','Seated Cable Row','Membros Superiores','Costas','cable'),
('inverted-row','Inverted Row','Remada Invertida','Inverted Row','Membros Superiores','Costas','bodyweight'),
('dumbbell-shoulder-press','Dumbbell Shoulder Press','Press de Ombros com Halteres','Dumbbell Shoulder Press','Membros Superiores','Ombros','dumbbell'),
('barbell-shoulder-press','Barbell Shoulder Press','Press de Ombros com Barra','Barbell Shoulder Press','Membros Superiores','Ombros','barbell'),
('machine-shoulder-press','Machine Shoulder (Military) Press','Press de Ombros na Máquina','Machine Shoulder Press','Membros Superiores','Ombros','machine'),
('dumbbell-lateral-raise','Side Lateral Raise','Elevação Lateral com Halteres','Dumbbell Lateral Raise','Membros Superiores','Ombros','dumbbell'),
('dumbbell-front-raise','Front Dumbbell Raise','Elevação Frontal com Halteres','Dumbbell Front Raise','Membros Superiores','Ombros','dumbbell'),
('rear-delt-fly','Reverse Flyes','Aberturas Inversas','Rear Delt Fly','Membros Superiores','Ombros','dumbbell'),
('face-pull','Face Pull','Face Pull','Face Pull','Membros Superiores','Ombros','cable'),
('barbell-curl','Barbell Curl','Curl de Bíceps com Barra','Barbell Curl','Membros Superiores','Bíceps','barbell'),
('ez-bar-curl','EZ-Bar Curl','Curl de Bíceps com Barra EZ','EZ-Bar Curl','Membros Superiores','Bíceps','ez bar'),
('dumbbell-biceps-curl','Dumbbell Bicep Curl','Curl de Bíceps com Halteres','Dumbbell Biceps Curl','Membros Superiores','Bíceps','dumbbell'),
('hammer-curl','Hammer Curls','Curl Martelo','Hammer Curl','Membros Superiores','Bíceps','dumbbell'),
('incline-dumbbell-curl','Incline Dumbbell Curl','Curl Inclinado com Halteres','Incline Dumbbell Curl','Membros Superiores','Bíceps','dumbbell'),
('cable-biceps-curl','Standing Biceps Cable Curl','Curl de Bíceps no Cabo','Cable Biceps Curl','Membros Superiores','Bíceps','cable'),
('preacher-curl','Preacher Curl','Curl no Banco Scott','Preacher Curl','Membros Superiores','Bíceps','ez bar'),
('close-grip-bench-press','Close-Grip Barbell Bench Press','Supino com Pegada Fechada','Close-Grip Bench Press','Membros Superiores','Tríceps','barbell'),
('bench-dip','Bench Dips','Fundos no Banco','Bench Dip','Membros Superiores','Tríceps','bodyweight'),
('parallel-bar-dip','Dips - Triceps Version','Fundos nas Paralelas','Parallel Bar Dip','Membros Superiores','Tríceps','bodyweight'),
('triceps-pushdown','Triceps Pushdown','Extensão de Tríceps na Polia','Triceps Pushdown','Membros Superiores','Tríceps','cable'),
('rope-triceps-pushdown','Triceps Pushdown - Rope Attachment','Extensão de Tríceps com Corda','Rope Triceps Pushdown','Membros Superiores','Tríceps','cable'),
('overhead-rope-triceps-extension','Triceps Overhead Extension with Rope','Extensão de Tríceps Acima da Cabeça com Corda','Overhead Rope Triceps Extension','Membros Superiores','Tríceps','cable'),
('dumbbell-triceps-extension','Standing Dumbbell Triceps Extension','Extensão de Tríceps com Haltere','Dumbbell Triceps Extension','Membros Superiores','Tríceps','dumbbell'),
('ez-bar-skull-crusher','EZ-Bar Skullcrusher','Extensão de Tríceps Deitado com Barra EZ','EZ-Bar Skull Crusher','Membros Superiores','Tríceps','ez bar'),
('bodyweight-squat','Bodyweight Squat','Agachamento com Peso Corporal','Bodyweight Squat','Membros Inferiores','Quadríceps','bodyweight'),
('back-squat','Barbell Full Squat','Agachamento com Barra','Back Squat','Membros Inferiores','Quadríceps','barbell'),
('front-squat','Front Barbell Squat','Agachamento Frontal','Front Squat','Membros Inferiores','Quadríceps','barbell'),
('goblet-squat','Goblet Squat','Agachamento Goblet','Goblet Squat','Membros Inferiores','Quadríceps','dumbbell'),
('leg-press','Leg Press','Prensa de Pernas','Leg Press','Membros Inferiores','Quadríceps','machine'),
('leg-extension','Leg Extensions','Extensão de Pernas','Leg Extension','Membros Inferiores','Quadríceps','machine'),
('dumbbell-lunge','Dumbbell Lunges','Afundos com Halteres','Dumbbell Lunge','Membros Inferiores','Quadríceps','dumbbell'),
('bulgarian-split-squat','Split Squat with Dumbbells','Agachamento Búlgaro com Halteres','Bulgarian Split Squat','Membros Inferiores','Quadríceps','dumbbell'),
('dumbbell-step-up','Dumbbell Step Ups','Subida ao Banco com Halteres','Dumbbell Step-Up','Membros Inferiores','Quadríceps','dumbbell'),
('romanian-deadlift','Romanian Deadlift','Peso Morto Romeno','Romanian Deadlift','Membros Inferiores','Isquiotibiais','barbell'),
('stiff-leg-dumbbell-deadlift','Stiff-Legged Dumbbell Deadlift','Peso Morto de Pernas Estendidas com Halteres','Stiff-Leg Dumbbell Deadlift','Membros Inferiores','Isquiotibiais','dumbbell'),
('lying-leg-curl','Lying Leg Curls','Flexão de Pernas Deitado','Lying Leg Curl','Membros Inferiores','Isquiotibiais','machine'),
('seated-leg-curl','Seated Leg Curl','Flexão de Pernas Sentado','Seated Leg Curl','Membros Inferiores','Isquiotibiais','machine'),
('slider-leg-curl','Platform Hamstring Slides','Flexão de Pernas Deslizante','Slider Leg Curl','Membros Inferiores','Isquiotibiais','bodyweight'),
('glute-ham-raise','Natural Glute Ham Raise','Elevação Glúteo-Isquiotibial','Glute-Ham Raise','Membros Inferiores','Isquiotibiais','bodyweight'),
('barbell-hip-thrust','Barbell Hip Thrust','Hip Thrust com Barra','Barbell Hip Thrust','Membros Inferiores','Glúteos','barbell'),
('glute-bridge','Butt Lift (Bridge)','Ponte de Glúteos','Glute Bridge','Membros Inferiores','Glúteos','bodyweight'),
('single-leg-glute-bridge','Single Leg Glute Bridge','Ponte de Glúteos Unilateral','Single-Leg Glute Bridge','Membros Inferiores','Glúteos','bodyweight'),
('cable-glute-kickback','One-Legged Cable Kickback','Coice de Glúteo no Cabo','Cable Glute Kickback','Membros Inferiores','Glúteos','cable'),
('cable-pull-through','Pull Through','Pull-Through no Cabo','Cable Pull-Through','Membros Inferiores','Glúteos','cable'),
('band-hip-extension','Hip Extension with Bands','Extensão da Anca com Banda','Band Hip Extension','Membros Inferiores','Glúteos','resistance band'),
('standing-calf-raise','Standing Calf Raises','Elevação de Gémeos em Pé','Standing Calf Raise','Membros Inferiores','Gémeos','bodyweight'),
('standing-dumbbell-calf-raise','Standing Dumbbell Calf Raise','Elevação de Gémeos em Pé com Halteres','Standing Dumbbell Calf Raise','Membros Inferiores','Gémeos','dumbbell'),
('seated-calf-raise','Seated Calf Raise','Elevação de Gémeos Sentado','Seated Calf Raise','Membros Inferiores','Gémeos','machine'),
('leg-press-calf-raise','Calf Press On The Leg Press Machine','Elevação de Gémeos na Prensa','Leg Press Calf Raise','Membros Inferiores','Gémeos','machine'),
('smith-machine-calf-raise','Smith Machine Calf Raise','Elevação de Gémeos na Smith','Smith Machine Calf Raise','Membros Inferiores','Gémeos','smith machine'),
('plank','Plank','Prancha','Plank','Core','Abdómen','bodyweight'),
('dead-bug','Dead Bug','Dead Bug','Dead Bug','Core','Abdómen','bodyweight'),
('crunch','Crunches','Abdominal Crunch','Crunch','Core','Abdómen','bodyweight'),
('reverse-crunch','Reverse Crunch','Crunch Inverso','Reverse Crunch','Core','Abdómen','bodyweight'),
('hanging-leg-raise','Hanging Leg Raise','Elevação de Pernas Suspenso','Hanging Leg Raise','Core','Abdómen','bodyweight'),
('ab-wheel-rollout','Ab Roller','Roda Abdominal','Ab Wheel Rollout','Core','Abdómen','ab wheel'),
('cable-crunch','Cable Crunch','Crunch no Cabo','Cable Crunch','Core','Abdómen','cable'),
('pallof-press','Pallof Press','Press Pallof','Pallof Press','Core','Abdómen','cable'),
('back-extension','Hyperextensions (Back Extensions)','Extensão Lombar','Back Extension','Core','Lombar','bodyweight'),
('floor-back-extension','Hyperextensions With No Hyperextension Bench','Extensão Lombar no Chão','Floor Back Extension','Core','Lombar','bodyweight'),
('superman','Superman','Superman','Superman','Core','Lombar','bodyweight'),
('good-morning','Stiff Leg Barbell Good Morning','Good Morning com Barra','Barbell Good Morning','Core','Lombar','barbell'),
('barbell-deadlift','Barbell Deadlift','Peso Morto com Barra','Barbell Deadlift','Core','Lombar','barbell'),
]

def main():
    p=argparse.ArgumentParser(); p.add_argument('source'); p.add_argument('output'); a=p.parse_args()
    raw=Path(a.source).read_bytes(); data=json.loads(raw); by_name={x['name']:x for x in data}
    missing=[r[1] for r in CURATED if r[1] not in by_name]
    if missing: raise SystemExit('Missing source exercises: '+', '.join(missing))
    exercises=[]
    for stable_id, source_name, pt, en, region, group, equipment in CURATED:
        src=by_name[source_name]
        exercises.append({'id':stable_id,'names':{'pt':pt,'en':en},'region':region,'muscleGroup':group,
          'equipment':equipment,'videoUrl':None,'source':{'dataset':'Free Exercise DB','exerciseId':src['id'],'exerciseName':source_name}})
    master={'schemaVersion':1,'catalogVersion':'1.0.0','generatedOn':date.today().isoformat(),
      'sourceAudit':{'repository':'https://github.com/yuhonas/free-exercise-db','datasetPath':'dist/exercises.json',
      'license':'Unlicense','sourceRecordCount':len(data),'sourceSha256':hashlib.sha256(raw).hexdigest(),
      'mediaCopied':False,'instructionsCopied':False},'exercises':exercises}
    Path(a.output).write_text(json.dumps(master,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Wrote {len(exercises)} exercises to {a.output}')
if __name__=='__main__': main()
