// Development companion: node fretboard-explorer-tests.cjs [current HTML] [v30 HTML]
// No dependencies. Tests the actual embedded musical/state functions, not a copy.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const load = file => {
  const script = fs.readFileSync(file,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\binit\(\);\s*$/, '');
  const ctx = vm.createContext({URLSearchParams});
  vm.runInContext(script,ctx);
  return code => JSON.parse(vm.runInContext(`JSON.stringify(${code})`,ctx));
};
const current=load(process.argv[2] || path.join(__dirname,'index.html'));
assert.equal(current('pitchToMidi("C3")'),48);
assert.equal(current('pitchToMidi("Bb3")'),58);
assert.equal(current('midiToFrequency(69)'),440);
assert.equal(current('pitchClass(60+12)'),current('pitchClass(60)'));
assert.deepEqual(current('recogniseChords(new Set([0,4,7,9]))'),[{root:0,suffix:'6'},{root:9,suffix:'m7'}]);
assert.deepEqual(current('recogniseChords(new Set([0,4]))'),[]);
assert.equal(current('intervalLabel(0,recogniseChords(new Set([0,4,7])),0)'),'R');
assert.equal(current('intervalLabel(0,[],0)'),'1');
assert.equal(current('intervalLabel(0,[],null)'),'');
assert.equal(current('parseHash("#r=none&d=both").displayMode'),'notes');
assert.equal(current('parseHash("#t=invalid&r=18&f=17").tuning'),'c6');
assert.deepEqual(current('[...parseHash("#n=0,11,14,foo,0").selectedNotes]'),[0,11]);
assert.deepEqual(current('[...parseHash("#n=").selectedNotes]'),[]);
assert.equal(current('serialiseState(parseHash(serialiseState(defaults())))'),current('serialiseState(defaults())'));

// The collapsed landscape summary uses the displayed spelling and pitch order.
assert.equal(current('formatNotesSummary(defaults())'), 'C E G · Ref C');
assert.equal(current('formatNotesSummary(parseHash("#n=&r=none"))'), 'No notes · Ref None');
assert.equal(current('formatNotesSummary(parseHash("#n=7,1,0&r=3&s=flat"))'), 'C D♭ G · Ref E♭');
assert.equal(current('formatNotesSummary(parseHash("#n=1,7&r=1&s=dual"))'), 'C♯/D♭ G · Ref C♯/D♭');
// At 14 characters keep the names. At 15 switch to the count, even for the same number of notes.
assert.equal(current('formatNotesSummary(parseHash("#n=0,1,2,4,5,7,9&s=sharp"))'), 'C C♯ D E F G A · Ref C');
assert.equal(current('formatNotesSummary(parseHash("#n=0,1,2,3,4,5,7&s=sharp"))'), '7 notes · Ref C');

assert.equal(current('FRET_COUNT'),22);
for(const count of [12,22]) {
  const legacy = '#t=uke-high-g&n=1,11&r=none&d=both&s=flat&f='+count;
  assert.equal(current(`serialiseState(parseHash("${legacy}"))`),'t=uke-high-g&n=1%2C11&r=none&d=notes&s=flat');
}
assert.deepEqual(current('TUNINGS.find(t=>t.id==="uke-high-g").strings'),[69,64,60,67]);
assert.deepEqual(current('TUNINGS.find(t=>t.id==="bass-std").strings'),[43,38,33,28]);
console.log('Musical logic and state tests passed.');
const baseline=process.argv[3] || path.join(__dirname,'lap-steel-30.html');
if(fs.existsSync(baseline)) {
  const old=load(baseline);
  assert.deepEqual(current('TUNINGS.map(t=>[t.id,t.strings])'),old('TUNINGS.map(t=>[t.id,t.strings])'));
  const oldResults=old(`Array.from({length:4096},(_,mask)=>{state.selectedNotes=new Set(Array.from({length:12},(_,i)=>i).filter(i=>mask&(1<<i)));return recognise()})`);
  const newResults=current(`Array.from({length:4096},(_,mask)=>presentChords(recogniseChords(new Set(Array.from({length:12},(_,i)=>i).filter(i=>mask&(1<<i)))),0,'dual'))`);
  assert.deepEqual(newResults,oldResults);
  console.log('All 4,096 pitch-class subsets match v30 chord results; all tuning pitches match.');
}
