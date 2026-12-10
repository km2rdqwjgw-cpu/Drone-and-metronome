
\f0\fs32 \cf0 const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];\
const GUITAR_LOWEST_MIDI = 40;\
const GUITAR_HIGHEST_MIDI = 88;\
\
const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);\
const midiToName = (midi) => NOTE_NAMES[midi % 12] + (Math.floor(midi / 12) - 1);\
\
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();\
\
const drone = \{\
  osc: null,\
  gain: null,\
  midi: null,\
  playing: false,\
\};\
\
const metronome = \{\
  playing: false,\
  bpm: 120,\
  beatsPerBar: 4,\
  currentBeat: 0,\
  nextTime: 0,\
  timer: null,\
\};\
\
const noteGrid = document.getElementById("note-grid");\
const droneToggle = document.getElementById("drone-toggle");\
const droneVolume = document.getElementById("drone-volume");\
const droneStatus = document.getElementById("drone-status");\
const metroToggle = document.getElementById("metro-toggle");\
const bpmSlider = document.getElementById("bpm");\
const bpmValue = document.getElementById("bpm-value");\
const beatsPerBarSelect = document.getElementById("beats-per-bar");\
\
function buildNoteGrid() \{\
  for (let midi = GUITAR_LOWEST_MIDI; midi <= GUITAR_HIGHEST_MIDI; midi++) \{\
    const btn = document.createElement("button");\
    btn.className = "note-btn";\
    btn.textContent = midiToName(midi);\
    btn.dataset.midi = midi;\
    btn.addEvent}