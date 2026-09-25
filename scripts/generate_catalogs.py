#!/usr/bin/env python3
"""Generate language-specific import catalogs and exercises datasets from canonical master.json."""
import argparse
import json
from pathlib import Path

REGIONS = {
    'upper': {'pt': 'Membros Superiores', 'en': 'Upper Body'},
    'lower': {'pt': 'Membros Inferiores', 'en': 'Lower Body'},
    'core': {'pt': 'Tronco / Core', 'en': 'Core'},
}

GROUPS = {
    'chest': {'pt': 'Peito', 'en': 'Chest'},
    'back': {'pt': 'Costas', 'en': 'Back'},
    'shoulders': {'pt': 'Ombros', 'en': 'Shoulders'},
    'biceps': {'pt': 'Bíceps', 'en': 'Biceps'},
    'triceps': {'pt': 'Tríceps', 'en': 'Triceps'},
    'quadriceps': {'pt': 'Quadríceps', 'en': 'Quadriceps'},
    'hamstrings': {'pt': 'Isquiotibiais', 'en': 'Hamstrings'},
    'glutes': {'pt': 'Glúteos', 'en': 'Glutes'},
    'calves': {'pt': 'Gémeos', 'en': 'Calves'},
    'abs': {'pt': 'Abdómen', 'en': 'Abdominals'},
}


def build_exercises(master, lang):
    """Build canonical exercises array strictly following schema 1.B."""
    rows = []
    for x in master['exercises']:
        reg_id = x['regionId']
        grp_id = x['muscleGroupId']
        is_pt = (lang == 'pt')
        rows.append({
            'id': x['id'],
            'name': x['names']['pt'] if is_pt else x['names']['en'],
            'name_en': x['names']['en'],
            'regionId': reg_id,
            'regionName': REGIONS[reg_id][lang],
            'muscleGroupId': grp_id,
            'muscleGroupName': GROUPS[grp_id][lang],
            'instructions': x['instructions'][lang],
            'videoUrl': x['videoUrl'],
        })
    return rows


def build_catalog(master, lang):
    """Build backward-compatible catalog for Android GymTracker and NevesClient."""
    is_pt = (lang == 'pt')
    rows = []
    for x in master['exercises']:
        reg_id = x['regionId']
        grp_id = x['muscleGroupId']
        reg_name = REGIONS[reg_id][lang]
        grp_name = GROUPS[grp_id][lang]
        rows.append({
            'id': x['id'],
            'name': x['names']['pt'] if is_pt else x['names']['en'],
            'name_en': x['names']['en'],
            'regionId': reg_id,
            'regionName': reg_name,
            'region': reg_name,
            'muscleGroupId': grp_id,
            'muscleGroupName': grp_name,
            'muscleGroup': grp_name,
            'equipment': 'dynamic',
            'instructions': x['instructions'][lang],
            'videoUrl': x['videoUrl'],
        })
    return {
        'schemaVersion': master['schemaVersion'],
        'catalogVersion': master['catalogVersion'],
        'language': lang,
        'source': 'Neves PT Manager canonical exercise library',
        'exercises': rows,
    }


def main():
    p = argparse.ArgumentParser()
    p.add_argument('master', nargs='?', default='master.json')
    p.add_argument('output_dir', nargs='?', default='.')
    a = p.parse_args()

    master = json.loads(Path(a.master).read_text(encoding='utf-8'))
    out = Path(a.output_dir)
    out.mkdir(parents=True, exist_ok=True)

    for lang in ('pt', 'en'):
        cat_file = out / f'catalog_{lang}.json'
        cat_file.write_text(json.dumps(build_catalog(master, lang), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Wrote {cat_file}')

        exe_file = out / f'exercises_{lang}.json'
        exe_file.write_text(json.dumps(build_exercises(master, lang), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Wrote {exe_file}')


if __name__ == '__main__':
    main()
