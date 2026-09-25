const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const files = [
  'exercises_pt.json',
  'exercises_en.json',
  'index.json',
  'catalog_pt.json',
  'catalog_en.json',
  'master.json',
  'schema/exercises.schema.json',
  'schema/master.schema.json'
];

console.log('=== 1. JSON SYNTAX VALIDATION ===');
for (const f of files) {
  try {
    const raw = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const parsed = JSON.parse(raw);
    const size = Array.isArray(parsed) ? `${parsed.length} items` : `${Object.keys(parsed).length} keys`;
    console.log(`[PASS] ${f} is valid JSON (${size})`);
  } catch (err) {
    console.error(`[FAIL] ${f}:`, err.message);
    process.exit(1);
  }
}

console.log('\n=== 2. SCHEMA 1.B RIGOROUS VALIDATION (exercises_pt.json) ===');
const exPt = JSON.parse(fs.readFileSync(path.join(ROOT, 'exercises_pt.json'), 'utf8'));
const requiredKeys = ['id', 'name', 'name_en', 'regionId', 'regionName', 'muscleGroupId', 'muscleGroupName', 'instructions', 'videoUrl'];
const validRegions = new Set(['upper', 'lower', 'core']);
const validGroups = new Set(['chest', 'back', 'shoulders', 'biceps', 'triceps', 'quadriceps', 'hamstrings', 'glutes', 'calves', 'abs']);

exPt.forEach((item, idx) => {
  const keys = Object.keys(item);
  if (keys.length !== 9) {
    throw new Error(`Item ${idx} (${item.id}) does not have exactly 9 keys: ${keys.join(', ')}`);
  }
  for (const k of requiredKeys) {
    if (!item[k] || typeof item[k] !== 'string') {
      throw new Error(`Item ${idx} (${item.id}) missing or invalid ${k}`);
    }
  }
  if (!validRegions.has(item.regionId)) {
    throw new Error(`Item ${idx} (${item.id}) invalid regionId: ${item.regionId}`);
  }
  if (!validGroups.has(item.muscleGroupId)) {
    throw new Error(`Item ${idx} (${item.id}) invalid muscleGroupId: ${item.muscleGroupId}`);
  }
  if (!item.videoUrl.startsWith('https://www.youtube.com/watch?v=')) {
    throw new Error(`Item ${idx} (${item.id}) invalid videoUrl: ${item.videoUrl}`);
  }
});
console.log(`[PASS] All ${exPt.length} exercises in exercises_pt.json strictly follow Schema 1.B!`);

console.log('\n=== 3. NO EQUIPMENT IN EXERCISE NAMES CHECK ===');
const forbidden = ['barra', 'haltere', 'halteres', 'halter', 'barbell', 'dumbbell'];
exPt.forEach(item => {
  const lowerPt = item.name.toLowerCase();
  const lowerEn = item.name_en.toLowerCase();
  for (const w of forbidden) {
    if (lowerPt.includes(w) || lowerEn.includes(w)) {
      throw new Error(`Item ${item.id} has equipment in name: '${item.name}' / '${item.name_en}'`);
    }
  }
});
console.log('[PASS] Zero exercises specify equipment in PT or EN names!');

console.log('\n=== 4. COUNTS PER MUSCLE GROUP ===');
const counts = {};
exPt.forEach(item => {
  counts[item.muscleGroupId] = (counts[item.muscleGroupId] || 0) + 1;
});
Object.entries(counts).forEach(([grp, cnt]) => {
  console.log(`  ${grp.padEnd(14)}: ${cnt}`);
});
console.log(`  -----------------------`);
console.log(`  TOTAL         : ${exPt.length}`);

console.log('\n=== 5. GYMTRACKER ANDROID COMPATIBILITY CHECK ===');
const catPt = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog_pt.json'), 'utf8'));
if (!catPt.schemaVersion || !catPt.catalogVersion || !catPt.language || !catPt.source || !Array.isArray(catPt.exercises)) {
  throw new Error('catalog_pt.json does not match ExerciseCatalog structure');
}
catPt.exercises.forEach((ex, idx) => {
  if (!ex.id || !ex.name || !ex.region || !ex.muscleGroup || !ex.equipment) {
    throw new Error(`catalog_pt.json exercise ${idx} missing required CatalogExercise field`);
  }
});
console.log('[PASS] catalog_pt.json has all required fields for GymTracker Android CatalogExercise!');

console.log('\n=== 6. LIST OF ALL CANONICAL EXERCISE IDs ===');
exPt.forEach((item, idx) => {
  console.log(`  ${String(idx + 1).padStart(2, ' ')}. [${item.muscleGroupId.padEnd(11)}] ${item.id} -> "${item.name}" ("${item.name_en}")`);
});
