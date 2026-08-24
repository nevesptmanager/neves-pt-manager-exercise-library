#!/usr/bin/env python3
"""Generate language-specific import catalogs from the normalized master."""
import argparse, json
from pathlib import Path

REGIONS={'pt':{'Membros Superiores':'Membros Superiores','Membros Inferiores':'Membros Inferiores','Core':'Core','Outros':'Outros'},
         'en':{'Membros Superiores':'Upper Body','Membros Inferiores':'Lower Body','Core':'Core','Outros':'Other'}}
GROUPS={'pt':{'Peito':'Peito','Costas':'Costas','Ombros':'Ombros','Bíceps':'Bíceps','Tríceps':'Tríceps','Quadríceps':'Quadríceps','Isquiotibiais':'Isquiotibiais','Glúteos':'Glúteos','Gémeos':'Gémeos','Abdómen':'Abdómen','Lombar':'Lombar','Outros':'Outros'},
        'en':{'Peito':'Chest','Costas':'Back','Ombros':'Shoulders','Bíceps':'Biceps','Tríceps':'Triceps','Quadríceps':'Quadriceps','Isquiotibiais':'Hamstrings','Glúteos':'Glutes','Gémeos':'Calves','Abdómen':'Abdominals','Lombar':'Lower Back','Outros':'Other'}}

def build(master,lang):
    rows=[]
    for x in master['exercises']:
        rows.append({'id':x['id'],'name':x['names'][lang], 'region':REGIONS[lang].get(x['region'],REGIONS[lang]['Outros']),
          'muscleGroup':GROUPS[lang].get(x['muscleGroup'],GROUPS[lang]['Outros']), 'equipment':x['equipment'], 'videoUrl':x['videoUrl']})
    return {'schemaVersion':master['schemaVersion'],'catalogVersion':master['catalogVersion'],'language':lang,
      'source':'Neves PT Manager exercise library master','exercises':rows}

def main():
    p=argparse.ArgumentParser(); p.add_argument('master'); p.add_argument('output_dir'); a=p.parse_args()
    master=json.loads(Path(a.master).read_text(encoding='utf-8')); out=Path(a.output_dir); out.mkdir(parents=True,exist_ok=True)
    for lang in ('pt','en'):
        target=out/f'catalog_{lang}.json'; target.write_text(json.dumps(build(master,lang),ensure_ascii=False,indent=2)+'\n',encoding='utf-8'); print(target)
if __name__=='__main__': main()
