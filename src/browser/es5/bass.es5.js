"use strict";
if (!Object.entries) {
  Object.entries = function (obj) {
    var ownProps = Object.keys(obj),
        i = ownProps.length,
        resArray = new Array(i);
    while (i--) {
      resArray[i] = [ownProps[i], obj[ownProps[i]]];
    }
    return resArray;
  };
}

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
(function (boombox) {
  var VERSION = "14.2.1";
  var error = {
    _msg: EMPTY,
    get msg() {
      return this._msg;
    },
    set msg(val) {
      this._msg = val;
    }
  };
  var DEF_INST = "piano";
  var DEF_SUPPORT_INST = new Set([DEF_INST, "drum", "guitar", "flute"]);
  var instrument = DEF_INST;
  var audioCtx = null;
  var masterGain = null;
  var _oBass = boombox.bass;
  var TheBass = {};
  boombox.bass = TheBass;
  function rename() {
    error.msg = 'renaming library';
    if (boombox.bass === TheBass) {
      boombox.bass = _oBass;
    }
    return TheBass;
  }
  function attach(libObject, functionObj) {
    Object.assign(libObject, functionObj);
  }
  attach(TheBass, {
    rename: rename,
    help: help,
    getErrorMsg: getErrorMsg,
    getChordNotes: getChordNotes,
    buildSequencer: buildSequencer
  });
  attach(TheBass, {
    oops: oops,
    ssup: ssup,
    playNote: playNote,
    playChord: playChord,
    playSequencer: playSequencer,
    stopSequencer: stopSequencer,
    setTempo: setTempo,
    setOctave: setOctave,
    getOctave: getOctave,
    getTempo: getTempo,
    getSampleTestCase: getSampleTestCase,
    getMaxSheetLength: getMaxSheetLength,
    setSaveAs: setSaveAs,
    setSustain: setSustain,
    getSustain: getSustain,
    setKey: setKey,
    getInstrument: getInstrument,
    setInstrument: setInstrument,
    getDuration: getDuration,
    getGuitarNote: getGuitarNote,
    getVersion: getVersion,
    hasComment: hasComment,
    getRoadmapStatus: getRoadmapStatus,
    getRoadmap: getRoadmap,
    setRoadmap: setRoadmap,
    setClassical: setClassical,
    getClassical: getClassical,
    setEncore: setEncore,
    aftermath: aftermath,
    isPlaying: isPlaying
  });
  function oops(message) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
    var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
      _ref$d = _ref.d0,
      d0 = _ref$d === void 0 ? DELAY_0 : _ref$d,
      _ref$d2 = _ref.d1,
      d1 = _ref$d2 === void 0 ? DELAY_1 : _ref$d2,
      _ref$d3 = _ref.d2,
      d2 = _ref$d3 === void 0 ? DELAY_2 : _ref$d3;
    var show = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
    if (!isBoomboxOnWindow) {
      console.log(message);
      return;
    }
    if (!show) {
      return;
    }
    var oopsContainer = document.getElementById('oopsContainer') || _createOopsContainer();
    var oopsEl = document.createElement('div');
    oopsEl.className = "oops oops-".concat(type);
    oopsEl.textContent = message;
    oopsContainer.appendChild(oopsEl);
    setTimeout(function () {
      oopsEl.classList.add('oops-show');
    }, d0);
    setTimeout(function () {
      oopsEl.classList.remove('oops-show');
      setTimeout(function () {
        oopsEl.remove();
      }, d1);
    }, d2);
  }
  var isBoomboxOnWindow = typeof window !== 'undefined' && boombox === window;
  function ssup() {
    var audi = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    var og = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    if (audi) {
      boombox.AudioContext = audi;
    }
    if (isBoomboxOnWindow) {
      audioCtx = new (boombox.AudioContext || boombox.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.22;
      masterGain.connect(audioCtx.destination);
    } else {
      if (typeof boombox.AudioContext !== 'undefined') {
        if (!og) {
          audioCtx = new boombox.AudioContext();
        } else {
          audioCtx = new boombox.AudioContext({
            latencyHint: 'playback'
          });
        }
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.22;
        masterGain.connect(audioCtx.destination);
      }
    }
  }
  try {
    ssup();
  } catch (exp) {
    isBoomboxOnWindow && oops("[Audio Setup Error] ".concat(exp), 'error');
  }
  var DEF_BPM = 90;
  var BPM = {
    _val: DEF_BPM,
    get val() {
      return this._val;
    },
    set val(v) {
      this._val = v;
      DEF_DURATION = 60 / this._val * (beats / beatType);
      DEF_MSEC = DEF_DURATION * 1000;
    }
  };
  var DELAY_0 = 10;
  var DELAY_1 = 300;
  var DELAY_2 = 3000;
  var BAR = "|";
  var DBL_BAR = "||";
  var REP_START = "|:";
  var REP_END = ":|";
  var DBL_REP_START = "||:";
  var DBL_REP_END = ":||";
  var BAR_REPEAT = "%";
  var BM = "/";
  var SEC_MAR = /^[A-Z]$/;
  var REP_NUM = /\((\d+)x\)/;
  var FULL_DUP = /^[A-Z]x\d+$/;
  var PART_DUP = /^[A-Z]\*\d+$/;
  var UPCASE = /^[A-Z]/;
  var NON_NEG = /\d+$/;
  var SPACE = /\s+/;
  var BTB_REP = ":|:";
  var DBL_BTB_REP = ":||:";
  var SKIP_NUM = /\[(\d+)\./;
  var TIME_SIG = /^(\d+)\/(1|2|4|8|16|32|64|128|256|512|1024)$/;
  var MUS_CHORD = /^([A-G])(#|b)?(m|maj|min|dim|aug|sus|maug)?(add|maj)?(\d*)?((b)(\d+))?(\/([A-Ga-g])(#|b)?)?$/;
  var MUS_NOTE = /^([a-g])(#|b)?(\/([a-gA-G])(#|b)?)?$/;
  var MUS_KEY = /^(([A-G])(#|b)?(m|[HM]m|)?)(~>(([A-G])(#|b)?(m|[HM]m|)?))?$/;
  var AUX = /^\(([^)]+)\)$/;
  var CMT_START = "<-";
  var CMT_END = "->";
  var _CODA_ = "CODA";
  var _TO_ = "TO.";
  var _AL_ = "AL.";
  var FINE = "FINE";
  var SEGNO = "$";
  var CODA = "+";
  var DC = "D.C.";
  var DS = "D.S.";
  var TOCODA = _TO_ + _CODA_;
  var DCALCODA = DC + _AL_ + _CODA_;
  var DSALCODA = DS + _AL_ + _CODA_;
  var DCALFINE = DC + _AL_ + FINE;
  var DSALFINE = DS + _AL_ + FINE;
  var MAX_SHEET_LENGTH = 3000;
  var FAKE = "G";
  var DEF_OCTAVE = 4;
  var STACKATO_LEGATO = 0.0001;
  var MIN_OCTAVE = 0;
  var MAX_OCTAVE = 8;
  var MIN_TEMPO = 30;
  var MAX_TEMPO = 300;
  var MIN_VOL = 0.0001;
  var MAX_VOL = 1;
  var PULSE_FLAG = true;
  var END = false;
  var SMP_SEQUENCER = [[['F', 'A', 'C'], 'C'], [['A', 'C', 'E'], 'E']];
  var DEF_REP_NUM = 1;
  var DEF_TIME_SIGNATURE = '4/4';
  var CLASSICAL = true;
  var MAX_VOLTA = 11;
  var MIN_ENCORE = 1;
  var MMM_ENCORE = 25;
  var MAX_ENCORE = 50;
  var MAX_REPEAT_MULTIPLIER = MAX_ENCORE * 3;
  var OCTAVE_LENGTH = 12;
  var EMPTY = "";
  var _DEF_TIME_SIGNATURE$s = DEF_TIME_SIGNATURE.split('/').map(Number),
    _DEF_TIME_SIGNATURE$s2 = _slicedToArray(_DEF_TIME_SIGNATURE$s, 2),
    beats = _DEF_TIME_SIGNATURE$s2[0],
    beatType = _DEF_TIME_SIGNATURE$s2[1];
  var DEF_DURATION = 60 / BPM.val;
  var DEF_MSEC = DEF_DURATION * 1000;
  var MAX_SECTION_REP = 51;
  var SMP_TESTCASE = "Title:Rhythmeus\nComposer:Chordius\nPerformer:⌨Qwerty🖱Clicky📲Tappy\n\n3/4 |: F7 / G | % | [1. G D G/D :| [2. Bmaj7 Aaug Fdim ||";
  var BASSBOARD_DB_FIELD = new Set(["Contributor", "Title"]);
  var CTRL_FUNCS = /^(Title|Key|Contributor|Artist|Composer|Arranger|Singer|Writer|Author|Musician|Song|Performer|Cover|Remix|Original|Genre|Tempo|Octave|SaveAs|Sustain|URL|Misc|Derivative|Roadmap|Classical|Encore)(:)(.+)$/;
  var SYNC_0 = new Set([setSustain.name, setRoadmap.name, setClassical.name, setKey.name]);
  var SYNC_1 = new Set([setTempo.name, setOctave.name, setInstrument.name, setEncore.name]);
  var ASYNC_0 = new Set([setSaveAs.name]);
  var _isPlaying = false;
  var validArgs = new WeakSet();
  var _sheetMusic;
  var _cmtActive = false;
  var cmtExist = _cmtActive;
  var notes = _initMusicMajorScale();
  var roadmapMode = null;
  var MAX_ROADMAP_VISITED = 333;
  var DEF_ROADMAP_VISITED = 1;
  var asyncFuncs = [];
  var currentTimeout;
  var _sCount = 0;
  var transpose = [0, 0, 0, 0];
  function _initMusicMajorScale() {
    var baseNotes = {
      1: 'C',
      2: 'C#',
      3: 'D',
      4: 'D#',
      5: 'E',
      6: 'F',
      7: 'F#',
      8: 'G',
      9: 'G#',
      10: 'A',
      11: 'A#',
      12: 'B'
    };
    var notes = _objectSpread({}, baseNotes);
    for (var _i = 0, _Object$entries = Object.entries(baseNotes); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
        key = _Object$entries$_i[0],
        value = _Object$entries$_i[1];
      notes[value] = Number(key);
    }
    var flatNotes = {
      'Db': 2,
      'Eb': 4,
      'Gb': 7,
      'Ab': 9,
      'Bb': 11
    };
    Object.assign(notes, flatNotes);
    return notes;
  }
  function help() {
    var manual = "| Rev ".concat(VERSION, " |\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nI. INTRODUCTION\n\nBASS, pronounced /be\u026As/, spelled /B-A-S-S/ all uppercase, is a musical chord\nnotation system. Derived from the word 'bass clef' of a piano instrument, it\nuses common musical symbols often found in a sheet music. Anyone can use the\nBASS system to try new chord progressions, compose, or learn music. The world is\nyour oyster!!!\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nII. THE BASICS\n\n1. Note\nA musical note is a single, basic building block of music. For a piano common\nmusical scale, it can be written as: C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb\nB.\n\n2. Chord\nA chord is a group of three or more notes played at the same time. For example,\nchord C (C major) consists of C E G. Chord C/E (C major / bass E) consists of C\nE G with a bass note E. Currently, the BASS system supports the following chord\ntype notations: C (C Major), Cm (C Minor), Caug (C Augmented), Cdim (C\nDiminished), Cmaj7 (C Major 7), C7 (C Dominant 7), Cm7 (C Minor 7), Cmmaj7 (C\nMinor-Major 7), Cm7b5 (C Half-Diminished), C7b5 (C Dominant-seventh flat five),\nCdim7 (C Fully Diminished), Csus2 (C Suspended 2), Csus4 (C Suspended 4), Cadd9\n(C Add 9), C5 (C Power Chord), Cmaj9 (C Major 9), C6 (C Major 6), C9 (C 9), C/E\n(C with E in the bass), Cmaug (C Minor Augmented).\n\n3. Sheet Music\nA sheet music is a written or printed guide for musicians. In the BASS system, \na single NOTE is written in lowercase letter 'a' to 'g' with optional sharp '#'\nor flat 'b' symbols. For example 3/4 | a bb c# | means to play note 'lah', \n'si flat', and 'doh sharp'. A CHORD is written in uppercase letter 'A' to 'G' \nwith optional sharp '#' or flat 'b' symbols. For example, 4/4 | D Ebm F#7 Gdim | \nmeans to play chord D major, E flat minor, F sharp seven, and G diminished \n(section III). The bass note after slash symbol / can either be lowercase or\nuppercase. For example, A/b or A/B both refers to chord A major with a 'B' in \nthe bass. For clarity, lowercase is recommended for single notes and uppercase \nfor chords. In the BASS system, a chord is the default unit.\n\n4. Musical Key\nIn Western classical music , a musical key (or Key) is a group of notes centered\naround a main note called the tonic. For example, in the key of C major, the \nnotes are: C D E F G A B, where C is the tonic. The music tends to start, end, \nor feel resolved on this tonic note. There are 2 modes for a musical key: major\nor minor. Major keys often sound bright, happy, or uplifting such as C major, \nG major. Minor keys often sound darker, sadder, or more emotional such as \nA minor, E minor. A musical key determines the key signature (the sharps or \nflats shown in sheet music). For examples, in the key of G major, the key \nsignature contains one sharp (F#). In the key of D minor, the key signature \ncontains one flat (Bb). Every major key has a relative minor key, and they share\nthe same key signature. For examples, C major - A minor (0 sharps, 0 flats), \nG major - E minor (1 sharp: F#) , F major - D minor (1 flat: Bb). Each minor key\nhas three common scale forms: natural minor (the basic form), harmonic minor \n(raises the 7th note), melodic minor (raises the 6th and 7th notes when \nascending). For examples, A natural minor: A B C D E F G; A harmonic minor: \nA B C D E F G#; A melodic minor (ascending): A B C D E F# G#. In the BASS\nsystem, setting a musical key at the beginning of a sheet music is optional but \nrecommended. For examples, Key:C, Key:C#m, Key:CbHm, Key:CbMm to indicate the \nsheet music is played in C major, C sharp natural minor, C flat harmonic minor, \nor C flat melodic minor. To transpose a sheet music from one key to another, use\n~> symbol. For example, Key:C~>B | D E F G || to convert the music sheet from C \nmajor to B major (section IV). Please note that, if no key is shown, assume it\nis C major.\n\n5. Time Signature\nA time signature is a musical notation symbol made of two stacked numbers\ntelling about the rhythm of a song such as: 4/4, 3/4, 6/8, etc. Time signature\nis usually written in the beginning of a sheet music. For example, 3/4 | A B C |\nD E / |. If the sheet music does not start with a time signature, by default the\ntime signature is 4/4. For example, | F D A C | B A B A |. Please note that,\ntime signature in the BASS system has more varieties than common sheet music.\nFor example, the numerator part represents the number of beats in a bar. The\ndenominator part is a power of two, representing a fraction of a whole note for\nadjusting the actual sheet music speed. For example, 8/16 means there are 8\nbeats in a bar, and the actual music speed will be adjusted based on the 16th\nnote. This is to accommodate the treble clef parts and other instruments. So do\nnot be surprised if you see a time signature such as 123/256 in the BASS system.\n\n6. Time Measure\nTime Measure (or Bar) is a small container of time that holds a specific number\nof beats. For example, the following bar contains 3 beats: | / / / |, this bar\ncontains 0 beat: | | Please note that, this Bar refers to time measure, not to\nbe mistaken with single Bar symbol | or double Bar symbol || (section III).\n    \n7. Opening Section\nAn opening section begins the sheet music. It may or may not have a leading\ntone. If it has a leading tone, the number of opening beats can not go over the\nnumerator beats of time signature. For example, A A | D / D / | Amaj7 / Amaj7 /\n|| is accepted with a leading tone A A (2 beats). Please note that, without a\nleading tone, an opening section usually starts with a | or |: or ||: or even\na double Bar || symbol although a double Bar is more commonly used to end the \nmusic or divide different time signature sections in a sheet music \n(section II.10). Last, in the BASS system, if a sheet music has a leading tone, \nits beginning is counted from the onset of that leading tone.\n\n8. Repeat Section\nA repeat section (or loop) is a section which is played again and again. The\nloop usually looks like this |: :| or ||: :|| or a loop back from beginning such\nas | :| and | :|| In some cases, it can use back to back loop :|: or :||:\nsymbols. For example, |: :|: :| or ||: :||: :|| By default, repeat section will\nloop for 1 time (2x), but it is up to the musician to modify it using repeat\nmultipliers such as (3x), (4x), etc. For example, |: (4x) F / / C | B / / A :|\nmeans loop 4 times over the 2 bars of chords. In the BASS system, if there is no\nmatching opening repeat symbols, it will go back to the beginning by default.\nFor example, 2/4 | C D | F G :| A B :| G G || will go back to the beginning\nthree times in total, resulted in ( C D F G ) ( C D F G ) ( A B )\n( C D F G A B ) ( C D F G A B ) ( G G ).\n\n9. Branching Section\nA branching section (or Volta Bracket) is used to skip from one section to\nanother of a sheet music AFTER REPEAT. It is written as an open bracket followed\nby a number and a dot. For example, [1. [2. [3. [123. , etc. The next example is\na section of a sheet music which will skip [1. and jump to [2. after repeat: 4/4\n|: A A A A | [1. B B B B :| [2. C C C C | D D D D | Please note that, the BASS\nsystem implements novel volta brackets, which include usages beyond common\nmusic notation. For example,\nClassical:No 2/4 |: A A | [1. B B | C C :| D D | [2. E E || will play\nA A B B C C, then go back to beginning and play A A, then jump to D D, and end\nwith E E. Notice that it does not jump to [2. like standard common musical\nnotation and this is expected in the BASS system, allowing more leeway for\nmusicians. This usage only works when 'Classical:No' setting is set at the\nbeginning of the sheet music (section II.11). Another example,\n3/4 | C C C |: D D D | A A A | [40. D D D :| [20. F F F :| [30. B B B ||\nAfter the 1st repeat, it will skip [40. bar to the next bar [20. After the 2nd\nrepeat, it will skip [40. bar and [20. bar to the next bar [30. Please note\nthat, the branching section relies on repeat symbols :| or :|| to move back to \nthe closest matching |: or ||: If not finding a match, it will go back to the\nbeginning of the sheet music. Also, colliding numbers for branching section are\nallowed but NOT RECOMMENDED for the clarity of a sheet music. For example,\ninstead of writing 3/4 | C C C | [1. D D D :| [1. E E E || it is recommended\nto replace the second [1. as [2. or so. Last, branching section can coexist with\nmultipliers from repeat sections. However, it will override the default behavior\nof multipliers in repeat sections. For example,\n2/4 | (123x) A A | [1. B B :| C C || will ignore (123x) on the second repeat.\nLast, it is generally recommended to use consecutive numbers in branching\nsection for the clarity of the sheet music. For example, instead of having this\n2/4 | D E | [1. F G :| [300. A A ||, it is more common to do this:\n2/4 | D E | [1. F G :| [2. A A ||.\n\n10. Ending Section\nA sheet music must end with either a single Bar | or a double Bar || symbol. If\nit ends with a || symbol, the system will stop playing (no loop back). \nOtherwise, the system by default will keep looping back from the beginning even \nwithout the musician's intervention. The number of times for looping back can be \nset with Encore:<number> at the beginning of the sheetmusic (section IV). Please\nnote that, if the sheetmusic ends with :| or :|| symbol, it will loop back \naccording to the sheetmusic direction before the default system loop back begins.\nFor the case of :|| symbol, it will stop eventually.\n\n11. Classical Rule\nBy default, the BASS system implements several classical rule checks to make\nsure the sheet music adhere to common classical standard. For example: if there \nis a leading tone in the sheet music (section II.7), this rule will be applied: \n'The number of opening beats and ending beats must equal the numerator beats in \ntime signature'. Another example is: in a repeat section, volta brackets should \nbe adjacent. Or one more example: the opening section can not begin with a \ndouble Bar || However, musicians can bypass all these classical rule checks by \nadding setting 'Classical:No' at the beginning of the sheet music (section IV).\n\n12. Tempo\nTempo is the speed or pace at which a piece of music is played. It is the number\nof beats per minutes (bpm) set up before playing the sheet music. In the BASS\nsystem, by default it is set to ").concat(DEF_BPM, ", assuming quarter note is in time \nsignature (4/4). Musicians can change tempo manually. Please note that, the \nactual final sheet music speed will be adjusted based on time signature \n(section II.5).\n\n13. Octave\nAn octave is the distance between two musical notes that share the same name\n(like two different C notes). It is exactly eight steps apart on a common\nmusical scale. In the BASS system, octave ranges can be from 0 to 8 where 0 is\nthe lowest bass, and 8 is the highest bass. By default, it uses octave 4 similar\nto the concept of middle C in a piano. Musicians can change it manually by\nadding system setting 'Octave:<number>' at the beginning of the sheet music \n(section IV).\n\n14. Space\nEvery musical symbol must be separated by a blank space. The recommended space\nis 1 blank character between two musical symbols. For example, one blank space\nbetween two opening notes in this sheet music 2/4 D D | F F |.\n\n15. Rhythm Slash /\nIn the BASS system, a rhythm slash / (or BM) represents one beat in a bar.\nBy default, it plays by repeating a previous chord. For example, 3/4 | A B / |\nwill play A B B. To turn off the default play, musicians can set Sustain:Yes\nat the beginning of the sheet music (section IV). For example,\nSustain:Yes 3/4 | A B / | will play A B only and silent on the last chord /.\nPlease note that this rhythm slash / symbol should not be mistaken with / in\na slash chord (section II.2).\n\n16. Duplicate %\nA duplicate symbol % means to repeat playing the previous bar (time measure). \nFor example, 3/4 | A B C | % || will play A B C A B C.\n\n17. Section Marker (#)\nA group of bars can be marked with a section marker such as (A) (B) (C), etc.\nInside the parenthesis, it must be a single uppercase letter from A to Z. Once a\nsection marker is defined, it can be used later in the sheet music to repeat\nthat section. For example, 3/4 | (A) F G A | B C D | (B) E F G | (C) D E F |\n(Bx3) || means the last bar will repeat the section marked with (B) three times.\nPlease note that, the section marker must be defined before used. For example,\n3/4 | D D D | (Mx2) G G G | will raise an error because (M) is not defined\nbefore it is used. Another example, 4/4 |: (3x) (T) C D E F :| (G) G A B C |\n(Tx2) || means the last bar will repeat 2 times the first bar (including 3x), so\nit will be played in total 6 times. By default, the marker works by scanning\nuntil the next marker is available to determine which section to repeat. If it\ndoesn't find any marker, it will scan until the end of the sheet music. For\nexample, 4/4 | C D E F | (Z) G A B C | D E F G | (Zx1) || means the last bar\nwill do a 1 time repeat for section (Z), which is G A B C | D E F G | Please\nnote that, there are 3 types of notations often used in section marker (section\nIII). For example, (Z), (Zx2), and (Z*2), in which (Z) is the section marker\ndefinition, (Zx2) is the section marker usage with 2 times repeat (INCLUDING\nmultipliers), and (Z*2) is the section marker usage with 2 times repeat\n(EXCLUDING multipliers). For example, 3/4 | A A A |: (3x) (Q) B B B :| (Qx3) ||\nwill play the last bar 9 times in total because of the multiplier (3x), whereas\n3/4 | A A A |: (3x) (Q) B B B :| (Q*3) || will play the last bar 3 times only.\nPlease note that, (Zx2) also works with branching section, preserving the\nbranching behavior, whereas (Z*2) will ignore branching behavior.\n\n18. Commented Section\nCommented section (or Vi-De) is a special marked section NOT to be played in\na sheet music. The commented opening symbol (Vi) is <- and the closing (De) is\n-> They are usually set after the opening section of a sheet music (section\nII.6). For example, 2/4 | G G | <- A A | B B | -> D D | <- E E | -> F F || will\nonly play | G G | D D | F F || This Vi-De mode can be useful to test playing\nonly specific parts of the sheet music. Please note that, in some cases playback\ndoes not echo any sound due to the commented sheet music containing only\nsustained chords. For example, | <- D D D D | -> / / / / ||.\n\n19. Roadmap Symbols\nIn a sheet music, there are special symbols ('roadmap symbols') which designate\nto change the music direction such as:\n(D.C.) : Go back to the beginning\n(D.S.) : Go to SEGNO symbol (").concat(SEGNO, ")\n(DC.AL.CODA) : Go back to the beginning, play until (TO.CODA) symbol, then jump\nto CODA symbol (").concat(CODA, ")\n(DS.AL.CODA) : Go to SEGNO symbol (").concat(SEGNO, "), play until (TO.CODA) symbol, then jump to\nCODA symbol (").concat(CODA, ")\n(DC.AL.FINE) : Go back to the beginning, play until (FINE) symbol, then end the\nmusic\n(DS.AL.FINE) : Go to SEGNO symbol (").concat(SEGNO, "), play until (FINE) symbol, then end the\nmusic\nBy default, in the BASS system during playback, it will immediately change the\nmusic direction upon encountering these symbols. For example, 2/4 | G G | C (").concat(SEGNO, ")\nC | E (TO.CODA) E | (D.S.AL.CODA) F (").concat(CODA, ") F || will play G G C C E E C E F.\nSometimes, musicians would prefer to apply those symbols from the second time\nafter music repeat instead. In such cases, they must use the system setting\n'Roadmap:OnRepeat' (section IV). For example, Roadmap:OnRepeat 2/4 | G G\n| C (").concat(SEGNO, ") C | E (TO.CODA) E | (D.S.AL.CODA) F (").concat(CODA, ") F :|| will play G G C C E E F F\nthe 1st time through, then play G G C C E E C E F like before. Please note that\nthese special roadmap symbols should be used carefully to avoid any confusion\nin the sheet music. Also, they can be applied for ONLY ONE TIME during the whole\nplayback in the BASS system. Last, if these symbols are located right before any\nrepeat symbols, they will be played after all the repeats. For example,\n| A A A A (FINE) ||: B B B B (D.C.AL.FINE) :|| will play A A A A B B B B, then\nrepeat B B B B, then go back to the beginning with (D.C.AL.FINE), and finally\nplay A A A A, ending there at (FINE).\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nIII. THE CHORD-BASED NOTATION SYSTEM\n\nKey:\n! m Hm Mm ~>\n\nTime Signature:\n3/4 4/4 6/8 2/2 2/4 12/8 5/4 7/8 9/8 11/8 13/8 15/16 7/4 3/8 6/16 32/64 8/128\n123/512 ...\n\nBar (incl. double):\n| ||\n\nOpening (incl. repeat):\n| |: ||:\n||\n\nClosing (incl. repeat):\n| || :| :||\n\nRepeat:\n:|\n:||\n|: :|\n||: :||\n|: :|: :|\n||: :||: :||\n\nMultiplier:\n(1x) (2x) (3x) (4x) (5x) ...\n\nBranching (Volta Bracket):\n[1. [2. [3. [4. [99. [101. [123. ...\n\nRhythm Slash (BM):\n/\n\nDuplicate:\n%\n\nChord:\nm aug dim maj7 7 m7 mmaj7 m7b5 7b5 dim7 sus sus2 sus4 add9 5 maj9 6 9 / maug\n\nNote:\n. /\n\nSection Marker:\n(#) (#x<number>) (#*<number>)\n\nComment (Vi-De):\n<- ->\n\nRoadmap:\n(FINE) (").concat(SEGNO, ") (").concat(CODA, ") (TO.CODA) (D.C.) (D.S.) (D.C.AL.CODA) (D.S.AL.CODA) (D.C.AL.FINE)\n(D.S.AL.FINE)\n\nAnnotation:\n(intro) (verse) (chorus) (bridge) (outro) (sustain) (p) (mf) (f) (ff) (allegro)\n(moderato) (adagio) (lyrics_separated_by_underscores) ...\n\n||||||\nRemark:\n! means any uppercase letter A-G with an optional # or b\n. means any lowercase letter a-g with an optional # or b\n... means et cetera\n# means any uppercase letter A-Z\n<number> means any whole number\nroadmap symbols are all uppercase\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nIV. SPECIAL NOTATIONS\n\nThe following notations are separate from the core musical notation system. They\nare case-sensitive and used for special purposes such as changing music tempo,\ntuning middle C, or save the sheet music to PDF or BASS files. Please note that,\nthey must be written at the beginning of the sheet music. Also, any value after\nthe double dot symbol (:) can not have any blank space. In the BASS system, it\nis recommended to use the underscore _ symbol. For example, Composer:Loremipsum_\nDolorsitamet_Maximus_Vesterialian_Batiatus_Mortdevold_Ninja_Chkft.\n\nTempo:<number> for example, Tempo:100 to set BPM=100\nOctave:<number> for example, Octave:5 to set middle C to C5\nSaveAs:PDF to save as pdf file using default host system\nSaveAs:BASS to save as .bass file\nSustain:Yes to stop playing previous chord when seeing / symbol\nSustain:No to repeat playing previous chord when seeing / symbol (default)\nTitle:<name> for example, Title:My_awesome_melody, required for .bass\nKey:<name> for example, Key:E, or Key:EMm~>Bm transpose E melodic to B minor\nArtist:<name> for example, Artist:The_BASS\nMusician:<name> for example, Musician:BeatBox\nComposer:<name> for example, Composer:RHYTHM\nArranger:<name> for example, Arranger:ChoRder\nSinger:<name> for example, Singer:Unknown\nWriter:<name> for example, Writer:Folklore\nAuthor:<name> for example, Author:Unknown\nSong:<name> for example, Song:Hip_And_Hop\nPerformer:<name> for example, Performer:Super-nova\nGenre:<type> for example, Genre:Rap\nCover:Yes to confirm it is a cover\nRemix:Yes to confirm it is a remix\nOriginal:Yes to confirm it is your original masterpiece\nContributor:<name> for example, Contributor:Newbie_Composer, required for .bass\nDerivative:Yes to confirm it is an arrangement from others' masterpiece\nURL:<address> URL:https://youtube.com/yourmusicchannel, optional but recommended\nfor .bass\nMisc:<anything> for example, Misc:anything_separated_by_underscore\nRoadmap:OnRepeat to activate roadmap symbols only after the music is repeated\nClassical:Yes to activate classical rule check (default)\nClassical:No to deactivate classical rule check\nEncore:<number> for example, Encore:1 to repeat playing the music one more time\n\nPlease note that, when setting Octave:<number> above, it is to set the BASS\ndefault system octave. It is not the same as the default octave used in other\ninstruments for treble clef parts.\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nV. BASSBOARD CHART\n\nThis section is also separate from the core musical notation system. It serves\nas a demo collection of sheet music where musicians can contribute to. A theme \npanel |||||| below the chart, accessible via the middle pagination button |, \nlets them switch visual themes while recording music.\n\nTo be listed on the chart, please save to .bass file and send it to this email:\nbassthemusic101 |at| gmail |dot| com. Please note that, certain settings are\nrequired in order to save to .bass such as Title: Contributor: or URL: (section\nIV). Last, any music (chords, rhythms, melody) is allowed, but lyrics and URLs\nwill be reviewed for explicit content prior to posting. A masterpiece with\nclarity is always appreciated!\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nVI. QWERTY KEYBOARD\n\nFor the treble clef parts of the BASS system:\n- Piano notes are mapped to qwerty and number row of a QWERTY computer keyboard.\nFor example, q,w,e,r,t,2,3...\n- Guitar notes are mapped to next rows. For example, a s d f g for frets and h j\nk l ; ' for strings 6 to 1.\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nVII. DISCLAIMER\n\nThe BASS system is written by a music enthusiast to help you learn rhythms,\nchords, and very basic compositions. It is by no means to replace a trained \nprofessional who can guide you through your complete music endeavor. This \nsystem is not designed with strict classical notation in mind. \nTake what works, make some music, and have fun!\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||\n\nVIII. SOURCE\n\nThe BASS system source code is as below. The library file is bass.js\n\nhttps://github.com/skujp/music\n\n||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||");
    return manual;
  }
  function getErrorMsg() {
    return error.msg;
  }
  function getChordNotes() {
    var chord = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : FAKE;
    chord = chord.trim();
    if (chord === BM) {
      return BM;
    }
    var match_s = chord.match(MUS_NOTE);
    if (match_s) {
      var _root = match_s[1].toUpperCase() + (match_s[2] || '');
      var _ebass = match_s[3] || '';
      var _ebassRoot = (match_s[4] ? match_s[4].toUpperCase() : '') + (match_s[5] || '');
      var _rootNoteNumber = notes[_root];
      var _ebassNoteNumber = null;
      var _t = transpose[0];
      _rootNoteNumber = (_rootNoteNumber + _t) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      var _chordNotes = new Set();
      _chordNotes.add(_rootNoteNumber);
      var _noteNames = [];
      var _iterator = _createForOfIteratorHelper(_chordNotes),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var noteNumber = _step.value;
          var nn = notes[noteNumber];
          _noteNames.push(nn);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      if (_ebass) {
        _ebassNoteNumber = notes[_ebassRoot];
        _ebassNoteNumber = (_ebassNoteNumber + _t) % OCTAVE_LENGTH || OCTAVE_LENGTH;
        var base = notes[_ebassNoteNumber];
        return [_noteNames, base];
      }
      return [_noteNames, null];
    }
    var match = chord.match(MUS_CHORD);
    if (!match) {
      error.msg = "invalid chord: ".concat(chord);
      return;
    }
    var root = match[1] + (match[2] || '');
    var quality = match[3] || '';
    var extension = match[4] || '';
    var number = match[5] || '';
    var eflat = match[6] || '';
    var eflatNumber = match[8] || '';
    var ebass = match[9] || '';
    var ebassRoot = (match[10] ? match[10].toUpperCase() : '') + (match[11] || '');
    var rootNoteNumber = notes[root];
    var thirdNoteNumber = (rootNoteNumber + 4) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    var fifthNoteNumber = (rootNoteNumber + 7) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    var sixthNoteNumber = null;
    var seventhNoteNumber = null;
    var ninthNoteNumber = null;
    var ebassNoteNumber = null;
    if (quality === 'm' || quality === 'min') {
      thirdNoteNumber = (thirdNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    } else if (quality === 'dim') {
      thirdNoteNumber = (thirdNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      fifthNoteNumber = (fifthNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    } else if (quality === 'aug') {
      fifthNoteNumber = (fifthNoteNumber + 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    } else if (quality === 'maug') {
      thirdNoteNumber = (thirdNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      fifthNoteNumber = (fifthNoteNumber + 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    }
    if (number === '6') {
      sixthNoteNumber = (rootNoteNumber + 9) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    } else if (number === '7') {
      if (extension === 'maj' || quality === 'maj') {
        seventhNoteNumber = (rootNoteNumber + 11) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      } else {
        seventhNoteNumber = (rootNoteNumber + 10) % OCTAVE_LENGTH || OCTAVE_LENGTH;
        if (quality === 'dim') {
          seventhNoteNumber = (seventhNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
        }
      }
    } else if (number === '9') {
      if (extension === 'add') {
        ninthNoteNumber = (rootNoteNumber + 14) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      } else if (extension === 'maj' || quality === 'maj') {
        seventhNoteNumber = (rootNoteNumber + 11) % OCTAVE_LENGTH || OCTAVE_LENGTH;
        ninthNoteNumber = (rootNoteNumber + 14) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      } else {
        seventhNoteNumber = (rootNoteNumber + 10) % OCTAVE_LENGTH || OCTAVE_LENGTH;
        ninthNoteNumber = (rootNoteNumber + 14) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      }
    } else if (number === '5') {
      if (!eflat) {
        thirdNoteNumber = null;
      }
    } else if (number === '4') {
      if (quality === 'sus' && !extension) {
        thirdNoteNumber = (thirdNoteNumber + 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      }
    } else if (number === '2') {
      if (quality === 'sus' && !extension) {
        thirdNoteNumber = (thirdNoteNumber - 2) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      }
    }
    if (eflat) {
      if (eflatNumber === '5') {
        fifthNoteNumber = (fifthNoteNumber - 1) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      }
    }
    if (ebass) {
      ebassNoteNumber = notes[ebassRoot];
    }
    var chordNotes = new Set();
    var t0 = transpose[0];
    var t3 = transpose[1];
    var t6 = transpose[2];
    var t7 = transpose[3];
    rootNoteNumber = (rootNoteNumber + t0) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    chordNotes.add(rootNoteNumber);
    if (thirdNoteNumber) {
      thirdNoteNumber = (thirdNoteNumber + t0 + t3) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      chordNotes.add(thirdNoteNumber);
    }
    if (fifthNoteNumber) {
      fifthNoteNumber = (fifthNoteNumber + t0) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      chordNotes.add(fifthNoteNumber);
    }
    if (sixthNoteNumber) {
      sixthNoteNumber = (sixthNoteNumber + t0 + t6) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      chordNotes.add(sixthNoteNumber);
    }
    if (seventhNoteNumber) {
      seventhNoteNumber = (seventhNoteNumber + t0 + t7) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      chordNotes.add(seventhNoteNumber);
    }
    if (ninthNoteNumber) {
      ninthNoteNumber = (ninthNoteNumber + t0) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      chordNotes.add(ninthNoteNumber);
    }
    var noteNames = [];
    var _iterator2 = _createForOfIteratorHelper(chordNotes),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _noteNumber = _step2.value;
        var _nn = notes[_noteNumber];
        noteNames.push(_nn);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    if (ebassNoteNumber) {
      ebassNoteNumber = (ebassNoteNumber + t0) % OCTAVE_LENGTH || OCTAVE_LENGTH;
      var _base = notes[ebassNoteNumber];
      return [noteNames, _base];
    }
    return [noteNames, null];
  }
  ;
  function buildSequencer() {
    var sheetMusic = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : EMPTY;
    _sheetMusic = {};
    _cmtActive = false;
    cmtExist = _cmtActive;
    roadmapMode = null;
    PULSE_FLAG = true;
    DEF_ROADMAP_VISITED = 1;
    CLASSICAL = true;
    DEF_OCTAVE = 4;
    asyncFuncs = [];
    _isPlaying = false;
    transpose = [0, 0, 0, 0];
    MMM_ENCORE = 25;
    if (sheetMusic.length > MAX_SHEET_LENGTH) {
      error.msg = "[SHEET MUSIC ERROR] length exceeds limit";
      return;
    }
    var openingTokens = new Set([BAR, REP_START, DBL_REP_START, DBL_BAR]);
    var closingTokens = new Set([DBL_BAR, DBL_REP_END]);
    var repeatTokens = new Set([REP_START, REP_END, DBL_REP_START, DBL_REP_END, BTB_REP, DBL_BTB_REP]);
    var seperateBarTokens = new Set([BAR]);
    var pulseBarTokens = new Set([BM]);
    var repeatPreviousBarTokens = new Set([BAR_REPEAT]);
    var roadmapTokens = new Set([FINE, SEGNO, CODA, TOCODA, DC, DS, DCALCODA, DSALCODA, DCALFINE, DSALFINE]);
    var validTokens = new Set([].concat(_toConsumableArray(openingTokens), _toConsumableArray(closingTokens), _toConsumableArray(repeatTokens), _toConsumableArray(seperateBarTokens), _toConsumableArray(pulseBarTokens), _toConsumableArray(repeatPreviousBarTokens)));
    var tokens = sheetMusic.trim().split(SPACE);
    var length = tokens.length;
    if (length > 0 && !tokens[length - 1].endsWith(BAR)) {
      error.msg = "[SHEET MUSIC ERROR] ending is | || :| or :||";
      return;
    }
    var index = 0;
    var syncFuncs = [];
    var match;
    var dupFuncs = new Set();
    var offset_beats = 0;
    while (index < length && (match = tokens[index].match(CTRL_FUNCS))) {
      var func = match[1];
      if (!dupFuncs.has(func)) {
        dupFuncs.add(func);
      } else {
        error.msg = "[SYSTEM SETTING ERROR] duplicated setting: ".concat(func);
        return;
      }
      var arg = match[3];
      var setFunc = 'set' + func;
      if (typeof boombox.bass[setFunc] !== 'function') {
        if (BASSBOARD_DB_FIELD.has(func)) {
          arg = arg.split('_').join(' ');
          func = func.toLowerCase();
          _sheetMusic[func] = arg;
        } else if (func == 'URL') {
          func = func.toLowerCase();
          _sheetMusic[func] = arg;
        }
        index += 1;
        offset_beats += 1;
        continue;
      }
      if (SYNC_0.has(setFunc)) {
        var status = boombox.bass[setFunc](arg);
        if (status !== undefined) {
          return;
        }
      } else if (SYNC_1.has(setFunc)) {
        syncFuncs.push([setFunc, arg]);
      } else if (ASYNC_0.has(setFunc)) {
        asyncFuncs.push([setFunc, arg]);
      } else {
        error.msg = "[AUTHORIZATION REQUIRED] ".concat(setFunc, " not permitted");
        return;
      }
      index += 1;
      offset_beats += 1;
    }
    var _DEF_TIME_SIGNATURE$s3 = DEF_TIME_SIGNATURE.split('/').map(Number);
    var _DEF_TIME_SIGNATURE$s4 = _slicedToArray(_DEF_TIME_SIGNATURE$s3, 2);
    beats = _DEF_TIME_SIGNATURE$s4[0];
    beatType = _DEF_TIME_SIGNATURE$s4[1];
    if (length > 0) {
      var _match = tokens[index].match(TIME_SIG);
      if (_match) {
        beats = parseInt(_match[1], 10);
        beatType = parseInt(_match[2], 10);
        index++;
        offset_beats += 1;
      } else {
        error.msg = "[TIME SIGNATURE ERROR] use default time signature ".concat(DEF_TIME_SIGNATURE);
      }
    } else {
      error.msg = "[SHEET MUSIC ERROR] empty sheet music";
      return;
    }
    if (beats == 0) {
      error.msg = "[TIME SIGNATURE ERROR] time signature numerator > 0";
      return;
    }
    BPM.val = DEF_BPM;
    var repeatStack = [];
    var repeatStackMap = {};
    var sequencer = [];
    var loopBackIndex = {};
    var repeatCount = {};
    var end = END;
    var voltaMap = {};
    var voltaArr = [];
    var roadmap = {};
    var roadmapVisited = {};
    var roadmapRank = [null, null, null, null, null];
    var openingClassicalCount = 0;
    var sectionMarker = [];
    var markerIndex = {};
    var currentSection = 0;
    if (!tokens[index] || !openingTokens.has(tokens[index])) {
      error.msg = "expected | or ||, got ".concat(tokens[index], ", assuming leading tone");
      while (index - offset_beats <= beats) {
        if (openingTokens.has(tokens[index])) {
          break;
        }
        var chord = getChordNotes(tokens[index]);
        if (chord) {
          sequencer.push(chord);
          openingClassicalCount++;
          if (openingClassicalCount > beats) {
            error.msg = "[OPENING ERROR 0] opening beats (".concat(openingClassicalCount, ") > time signature beats (").concat(beats, ")");
            return;
          }
        } else {
          return;
        }
        index++;
      }
    }
    if (tokens[index] == BAR || tokens[index] == DBL_BAR) {
      if (CLASSICAL && tokens[index] == DBL_BAR) {
        error.msg = "[CLASSICAL RULE ERROR 0] invalid opening bar: ".concat(DBL_BAR);
        return;
      }
      repeatStackMap[sequencer.length] = repeatStack.length;
      repeatStack.push([tokens[index], 0, DEF_REP_NUM]);
    } else if (tokens[index] == DBL_REP_START || tokens[index] == REP_START) {
      repeatStackMap[sequencer.length] = repeatStack.length;
      repeatStack.push([tokens[index], sequencer.length, DEF_REP_NUM]);
    } else {
      error.msg = "[OPENING ERROR 1] invalid at location ".concat(index + 1, ": ").concat(tokens[index]);
      return;
    }
    index++;
    var beatCount = 0;
    var maxsequencerlength = MAX_SHEET_LENGTH * MAX_SECTION_REP;
    for (var i = index; i < length; i++) {
      if (sequencer.length > maxsequencerlength) {
        error.msg = "[BUILD SEQUENCER ERROR] length too long (".concat(maxsequencerlength, "+ chars), reduce repeats or shorten sections");
        return;
      }
      if (_cmtActive) {
        if (tokens[i] == CMT_END) {
          _cmtActive = false;
        }
        continue;
      } else {
        if (tokens[i] == CMT_START) {
          _cmtActive = true;
          cmtExist = true;
          continue;
        }
      }
      if (i < length - 1 && (seperateBarTokens.has(tokens[i + 1]) || closingTokens.has(tokens[i + 1]) || repeatTokens.has(tokens[i + 1]))) {
        var rs = tokens[i].slice(1, -1);
        if (roadmapTokens.has(rs)) {
          if (rs in roadmap) {
            error.msg = "[ROADMAP DUPLICATE ERROR 1] exceed: ".concat(tokens[i]);
            return;
          }
          roadmap[rs] = sequencer.length;
          roadmapVisited[rs] = DEF_ROADMAP_VISITED;
          if (sequencer.length in roadmap) {
            error.msg = "[ROADMAP EXIST ERROR 1] exceed roadmap symbols at location ".concat(i);
            return;
          }
          roadmap[sequencer.length] = rs;
          if (rs === DC || rs === DCALCODA || rs === DCALFINE) {
            if (roadmapMode) {
              error.msg = "[ROADMAP DC DACAPO ERROR 1] exceed dc dacapo repeats: ".concat(DC, " ").concat(DCALCODA, " ").concat(DCALFINE);
              return;
            }
            roadmapMode = rs;
            roadmapRank[0] = rs;
          } else if (rs === DS || rs === DSALCODA || rs === DSALFINE) {
            if (roadmapMode) {
              error.msg = "[ROADMAP DS SEGNO ERROR 1] exceed ds segno repeats: ".concat(DS, " ").concat(DSALCODA, " ").concat(DSALFINE);
              return;
            }
            roadmapMode = rs;
            roadmapRank[0] = rs;
          }
          if (rs === SEGNO) {
            if (roadmapRank[1]) {
              error.msg = "[ROADMAP SEGNO ERROR 1] exceed (".concat(SEGNO, ") symbols repeats");
              return;
            }
            roadmapRank[1] = rs;
          } else if (rs === TOCODA) {
            if (roadmapRank[2]) {
              error.msg = "[ROADMAP TOCODA ERROR 1] exceed (TO.CODA) symbols repeats";
              return;
            }
            roadmapRank[2] = rs;
          } else if (rs === CODA) {
            if (roadmapRank[3]) {
              error.msg = "[ROADMAP CODA ERROR 1] exceed (".concat(CODA, ") symbols repeats");
              return;
            }
            roadmapRank[3] = rs;
          } else if (rs === FINE) {
            if (roadmapRank[4]) {
              error.msg = "[ROADMAP FINE ERROR 1] exceed (FINE) symbols repeats";
              return;
            }
            roadmapRank[4] = rs;
          }
          continue;
        } else if (tokens[i].match(REP_NUM) || tokens[i].match(SKIP_NUM)) {
          error.msg = "[MULTIPLIER OR VOLTA ERROR] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
          return;
        } else {
          var match_aux = tokens[i].match(AUX);
          if (match_aux) {
            var ucase = match_aux[1].toUpperCase();
            if (match_aux[1] !== ucase) {
              if (roadmapTokens.has(ucase)) {
                error.msg = "[KEYWORD ERROR 1] keyword ".concat(ucase, " is preserved for roadmap symbols");
                return;
              }
            }
            if (match_aux[1].match(SEC_MAR)) {
              if (match_aux[1] in markerIndex) {
                error.msg = "[AUX ERROR 0] section marker \"".concat(match_aux[1], "\" is already defined");
                return;
              }
              markerIndex[match_aux[1]] = currentSection;
              sectionMarker[markerIndex[match_aux[1]]] = sequencer.length;
              currentSection += 1;
              continue;
            }
            if (!match_aux[1].match(FULL_DUP) && !match_aux[1].match(PART_DUP)) {
              continue;
            }
          }
        }
      }
      beatCount = beatCount + 1;
      if (i == length - 1) {
        if (openingClassicalCount && beatCount + openingClassicalCount - 1 !== beats) {
          if (CLASSICAL) {
            error.msg = "[CLASSICAL RULE ERROR 1] opening beats (".concat(openingClassicalCount, ") + ending beats (").concat(beatCount - 1, ") <> time signature numerator (").concat(beats, ")");
            return;
          }
        }
        if (openingClassicalCount === 0 && beatCount !== beats + 1) {
          error.msg = "[ENDING BAR BEAT ERROR 1] ending bar beats (".concat(beatCount - 1, ") <> time signature numerator (").concat(beats, ")");
          return;
        }
        if (openingClassicalCount > 0 && beatCount == 1) {
          if (!CLASSICAL) {
            error.msg = "[ENDING BAR BEAT ERROR 2] invalid ending bar beats (".concat(beatCount - 1, ")");
            return;
          }
        }
        if (openingClassicalCount === beats && beatCount === 1) {
          error.msg = "[ENDING BAR BEAT ERROR 3] invalid ending bar beats (".concat(beatCount - 1, ")");
          return;
        }
      }
      if (beatCount > beats) {
        if (!seperateBarTokens.has(tokens[i]) && !closingTokens.has(tokens[i]) && !repeatTokens.has(tokens[i])) {
          error.msg = "[BAR BEAT COUNT ERROR 1] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
          return;
        }
        beatCount = 0;
      }
      if (validTokens.has(tokens[i])) {
        if (i < length - 1 && (beatCount == 1 && tokens[i] !== BM && tokens[i] !== BAR_REPEAT || beatCount > 1 && tokens[i] !== BM)) {
          error.msg = "[BAR BEAT COUNT ERROR 2] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
          return;
        }
        if (i == length - 1 && openingClassicalCount && sequencer.length == beats && beatCount - 1 < beats) {
          error.msg = "[BAR BEAT COUNT ERROR 3] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
          return;
        }
        if (pulseBarTokens.has(tokens[i])) {
          if (PULSE_FLAG) {
            var repeatChord = sequencer[sequencer.length - 1];
            if (repeatChord) {
              sequencer.push(repeatChord);
            } else {
              error.msg = "no previous chord to repeat at location ".concat(i + 1, ": ").concat(tokens[i]);
              sequencer.push(BM);
            }
          } else {
            sequencer.push(BM);
          }
          continue;
        }
        if (repeatPreviousBarTokens.has(tokens[i])) {
          if (length < 3 || !openingTokens.has(tokens[i - 1]) && !closingTokens.has(tokens[i + 1])) {
            error.msg = "[REPEAT PREVIOUS BAR ERROR] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
            return;
          }
          if (sequencer.length >= beats) {
            sequencer.push.apply(sequencer, _toConsumableArray(sequencer.slice(-beats)));
            beatCount = beats;
            continue;
          } else {
            error.msg = "[BEAT COUNT SYNTAX ERROR] cannot repeat previous bar at location ".concat(i + 1, " with: ").concat(tokens[i]);
            return;
          }
        }
        if (seperateBarTokens.has(tokens[i])) {
          continue;
        }
        if (repeatTokens.has(tokens[i])) {
          if (tokens[i] === REP_START || tokens[i] === DBL_REP_START) {
            repeatStackMap[sequencer.length] = repeatStack.length;
            repeatStack.push([tokens[i], sequencer.length, DEF_REP_NUM]);
            continue;
          } else if (tokens[i] === REP_END) {
            if (voltaArr.length > 0 && voltaArr[voltaArr.length - 1][2] == tokens.length) {
              voltaArr[voltaArr.length - 1][2] = sequencer.length;
              if (CLASSICAL && i + 1 < length && !tokens[i + 1].match(SKIP_NUM)) {
                error.msg = "[CLASSICAL VOLTA BRACKET ERROR 1] additional volta bracket required at location ".concat(i + 1, " after repeat symbols ").concat(tokens[i]);
                return;
              }
            }
            var p = void 0;
            var updateLoop = false;
            if (repeatStack.length) {
              p = repeatStack.pop();
              if (p[0] === REP_START || p[0] === BAR) {
                if (p[0] === BAR && voltaArr.length > 1 && voltaArr[voltaArr.length - 1][1] == voltaArr[voltaArr.length - 2][1]) {
                  loopBackIndex[sequencer.length - 1] = voltaArr[voltaArr.length - 1][1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM;
                } else {
                  loopBackIndex[sequencer.length - 1] = p[1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM * p[2];
                }
                updateLoop = true;
                if (voltaArr.length > 0) {
                  voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
                }
              } else {
                error.msg = "[STACK ERROR 1] mismatch ".concat(p, " for ").concat(tokens[i]);
                return;
              }
            }
            if (!updateLoop) {
              loopBackIndex[sequencer.length - 1] = 0;
              repeatCount[sequencer.length - 1] = DEF_REP_NUM;
              if (voltaArr.length > 0) {
                voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
              }
            }
            continue;
          } else if (tokens[i] === DBL_REP_END) {
            if (voltaArr.length > 0 && voltaArr[voltaArr.length - 1][2] == tokens.length) {
              voltaArr[voltaArr.length - 1][2] = sequencer.length;
              if (CLASSICAL && i + 1 < length && !tokens[i + 1].match(SKIP_NUM)) {
                error.msg = "[CLASSICAL VOLTA BRACKET ERROR 2] additional volta bracket required at location ".concat(i + 1, " after repeat symbols ").concat(tokens[i]);
                return;
              }
            }
            var _p = void 0;
            var _updateLoop = false;
            if (repeatStack.length) {
              _p = repeatStack.pop();
              if (_p[0] === DBL_REP_START || _p[0] === BAR) {
                if (_p[0] === BAR && voltaArr.length > 1 && voltaArr[voltaArr.length - 1][1] == voltaArr[voltaArr.length - 2][1]) {
                  loopBackIndex[sequencer.length - 1] = voltaArr[voltaArr.length - 1][1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM;
                } else {
                  loopBackIndex[sequencer.length - 1] = _p[1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM * _p[2];
                }
                _updateLoop = true;
                if (voltaArr.length > 0) {
                  voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
                }
              } else {
                error.msg = "[STACK ERROR 2] mismatch ".concat(_p, " for ").concat(tokens[i]);
                return;
              }
            }
            if (!_updateLoop) {
              loopBackIndex[sequencer.length - 1] = 0;
              repeatCount[sequencer.length - 1] = DEF_REP_NUM;
              if (voltaArr.length > 0) {
                voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
              }
            }
            continue;
          } else if (tokens[i] === BTB_REP) {
            if (voltaArr.length > 0 && voltaArr[voltaArr.length - 1][2] == tokens.length) {
              voltaArr[voltaArr.length - 1][2] = sequencer.length;
              if (CLASSICAL && i + 1 < length && !tokens[i + 1].match(SKIP_NUM)) {
                error.msg = "[CLASSICAL VOLTA BRACKET ERROR 3] additional volta bracket required at location ".concat(i + 1, " after repeat symbols ").concat(tokens[i]);
                return;
              }
            }
            var _p2 = void 0;
            var _updateLoop2 = false;
            if (repeatStack.length) {
              _p2 = repeatStack.pop();
              if (_p2[0] === REP_START || _p2[0] === BAR) {
                if (_p2[0] === BAR && voltaArr.length > 1 && voltaArr[voltaArr.length - 1][1] == voltaArr[voltaArr.length - 2][1]) {
                  loopBackIndex[sequencer.length - 1] = voltaArr[voltaArr.length - 1][1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM;
                } else {
                  loopBackIndex[sequencer.length - 1] = _p2[1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM * _p2[2];
                }
                _updateLoop2 = true;
                if (voltaArr.length > 0) {
                  voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
                }
              } else {
                error.msg = "[STACK ERROR 3] mismatch ".concat(_p2, " for ").concat(tokens[i]);
                return;
              }
            }
            if (!_updateLoop2) {
              loopBackIndex[sequencer.length - 1] = 0;
              repeatCount[sequencer.length - 1] = DEF_REP_NUM;
              if (voltaArr.length > 0) {
                voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
              }
            }
            repeatStack.push([REP_START, sequencer.length, DEF_REP_NUM]);
            continue;
          } else if (tokens[i] === DBL_BTB_REP) {
            if (voltaArr.length > 0 && voltaArr[voltaArr.length - 1][2] == tokens.length) {
              voltaArr[voltaArr.length - 1][2] = sequencer.length;
              if (CLASSICAL && i + 1 < length && !tokens[i + 1].match(SKIP_NUM)) {
                error.msg = "[CLASSICAL VOLTA BRACKET ERROR 4] additional volta bracket required at location ".concat(i + 1, " after repeat symbols ").concat(tokens[i]);
                return;
              }
            }
            var _p3 = void 0;
            var _updateLoop3 = false;
            if (repeatStack.length) {
              _p3 = repeatStack.pop();
              if (_p3[0] === DBL_REP_START || _p3[0] === BAR) {
                if (_p3[0] === BAR && voltaArr.length > 1 && voltaArr[voltaArr.length - 1][1] == voltaArr[voltaArr.length - 2][1]) {
                  loopBackIndex[sequencer.length - 1] = voltaArr[voltaArr.length - 1][1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM;
                } else {
                  loopBackIndex[sequencer.length - 1] = _p3[1];
                  repeatCount[sequencer.length - 1] = DEF_REP_NUM * _p3[2];
                }
                _updateLoop3 = true;
                if (voltaArr.length > 0) {
                  voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
                }
              } else {
                error.msg = "[STACK ERROR 4] mismatch ".concat(_p3, " for ").concat(tokens[i]);
                return;
              }
            }
            if (!_updateLoop3) {
              loopBackIndex[sequencer.length - 1] = 0;
              repeatCount[sequencer.length - 1] = DEF_REP_NUM;
              if (voltaArr.length > 0) {
                voltaArr[voltaArr.length - 1][1] = loopBackIndex[sequencer.length - 1];
              }
            }
            repeatStack.push([DBL_REP_START, sequencer.length, DEF_REP_NUM]);
            continue;
          }
        }
      } else {
        var match_rep_num = tokens[i].match(REP_NUM);
        if (match_rep_num) {
          beatCount = beatCount - 1;
          var _p4 = repeatStack.pop();
          if (_p4 === undefined || length >= 2 && tokens[i - 1] !== REP_START && tokens[i - 1] !== DBL_REP_START && _p4.length !== 3 || _p4[1] === 0 && sequencer.length !== 0) {
            error.msg = "[REPEAT MULTIPLIER ERROR] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
            return;
          }
          var num = Number(match_rep_num[1]);
          if (num > MAX_REPEAT_MULTIPLIER) {
            error.msg = "[REPEAT MULTIPLIER ERROR] \"".concat(tokens[i], "\" at location ").concat(i + 1, " exceeds limit (").concat(MAX_REPEAT_MULTIPLIER, "x)");
            return;
          }
          _p4[2] = num - 1;
          repeatStack.push(_p4);
          continue;
        }
        var match_skip_num = tokens[i].match(SKIP_NUM);
        if (match_skip_num) {
          beatCount = beatCount - 1;
          voltaMap[sequencer.length] = voltaArr.length;
          voltaArr.push([false, 0, tokens.length]);
          if (voltaArr.length > 1) {
            if (voltaArr.length > MAX_VOLTA) {
              error.msg = "[VOLTA BRACKETS ERROR] exceed volta brackets are in use, max allowed: ".concat(MAX_VOLTA);
              return;
            }
            voltaArr[voltaArr.length - 1][1] = voltaArr[voltaArr.length - 2][1];
          }
          continue;
        }
        var _match_aux = tokens[i].match(AUX);
        if (_match_aux) {
          beatCount = beatCount - 1;
          error.msg = "found an auxiliary: ".concat(tokens[i]);
          if (_match_aux[1].match(SEC_MAR)) {
            if (_match_aux[1] in markerIndex) {
              error.msg = "[AUX ERROR 1] section marker \"".concat(_match_aux[1], "\" is already defined");
              return;
            }
            markerIndex[_match_aux[1]] = currentSection;
            sectionMarker[markerIndex[_match_aux[1]]] = sequencer.length;
            currentSection += 1;
            continue;
          }
          if (_match_aux[1].match(FULL_DUP)) {
            var letter = _match_aux[1].match(UPCASE)[0];
            var times = _match_aux[1].match(NON_NEG)[0];
            if (!(letter in markerIndex)) {
              error.msg = "[AUX ERROR 2] section marker \"".concat(letter, "\" is not defined");
              return;
            }
            if (times > MAX_SECTION_REP) {
              error.msg = "[AUX ERROR 3] section number \"".concat(times, "\" exceeds maximum limit of ").concat(MAX_SECTION_REP);
              return;
            }
            sectionMarker[currentSection] = sequencer.length;
            currentSection += 1;
            var _i2 = 0;
            var left = markerIndex[letter];
            var right = left + 1;
            if (right < sectionMarker.length) {
              right = sectionMarker[right] - 1;
            } else {
              right = sequencer.length - 1;
            }
            left = sectionMarker[left];
            var offset = sequencer.length - 1 - right;
            var distance = right - left + 1;
            var temp = [];
            while (_i2 < times) {
              temp.push.apply(temp, _toConsumableArray(sequencer.slice(left, right + 1)));
              for (var key in loopBackIndex) {
                key = Number(key);
                if (key >= left && key <= right) {
                  var newkey = key + offset + distance * (_i2 + 1);
                  var newvalue = loopBackIndex[key] + offset + distance * (_i2 + 1);
                  loopBackIndex[newkey] = newvalue;
                }
              }
              for (var _key in repeatCount) {
                _key = Number(_key);
                if (_key >= left && _key <= right) {
                  var _newkey = _key + offset + distance * (_i2 + 1);
                  var _newvalue = repeatCount[_key];
                  repeatCount[_newkey] = _newvalue;
                }
              }
              for (var _key2 in voltaMap) {
                _key2 = Number(_key2);
                if (_key2 >= left && _key2 <= right) {
                  var _newkey2 = _key2 + offset + distance * (_i2 + 1);
                  var _newvalue2 = voltaArr.length;
                  voltaMap[_newkey2] = _newvalue2;
                  var volta = voltaArr[voltaMap[_key2]];
                  var newvolta = [volta[0], volta[1] + offset + distance * (_i2 + 1), volta[2] + offset + distance * (_i2 + 1)];
                  voltaArr.push(newvolta);
                }
              }
              _i2 += 1;
            }
            sequencer.push.apply(sequencer, temp);
            beatCount = beats;
            continue;
          } else if (_match_aux[1].match(PART_DUP)) {
            var _letter = _match_aux[1].match(UPCASE)[0];
            var _times = _match_aux[1].match(NON_NEG)[0];
            if (!(_letter in markerIndex)) {
              error.msg = "[AUX ERROR 4] section marker \"".concat(_letter, "\" is not defined");
              return;
            }
            if (_times > MAX_SECTION_REP) {
              error.msg = "[AUX ERROR 5] section number \"".concat(_times, "\" exceeds maximum limit of ").concat(MAX_SECTION_REP);
              return;
            }
            sectionMarker[currentSection] = sequencer.length;
            currentSection += 1;
            var _i3 = 0;
            var _left = markerIndex[_letter];
            var _right = _left + 1;
            if (_right < sectionMarker.length) {
              _right = sectionMarker[_right] - 1;
            } else {
              _right = sequencer.length - 1;
            }
            _left = sectionMarker[_left];
            var _temp = [];
            while (_i3 < _times) {
              _temp.push.apply(_temp, _toConsumableArray(sequencer.slice(_left, _right + 1)));
              _i3 += 1;
            }
            sequencer.push.apply(sequencer, _temp);
            beatCount = beats;
            continue;
          }
          if (roadmapTokens.has(_match_aux[1])) {
            if (_match_aux[1] in roadmap) {
              error.msg = "[ROADMAP DUPLICATE ERROR 2] exceed roadmap symbols: ".concat(tokens[i]);
              return;
            }
            roadmap[_match_aux[1]] = sequencer.length;
            roadmapVisited[_match_aux[1]] = DEF_ROADMAP_VISITED;
            if (sequencer.length in roadmap) {
              error.msg = "[ROADMAP EXIST ERROR 2] exceed existing roadmap symbols at location ".concat(i);
              return;
            }
            roadmap[sequencer.length] = _match_aux[1];
            if (_match_aux[1] === DC || _match_aux[1] === DCALCODA || _match_aux[1] === DCALFINE) {
              if (roadmapMode) {
                error.msg = "[ROADMAP DC DACAPO ERROR 2] exceed dc dacapo repeats: ".concat(DC, " ").concat(DCALCODA, " ").concat(DCALFINE);
                return;
              }
              roadmapMode = _match_aux[1];
              roadmapRank[0] = _match_aux[1];
            } else if (_match_aux[1] === DS || _match_aux[1] === DSALCODA || _match_aux[1] === DSALFINE) {
              if (roadmapMode) {
                error.msg = "[ROADMAP DS SEGNO ERROR 2] exceed ds segno repeats: ".concat(DS, " ").concat(DSALCODA, " ").concat(DSALFINE);
                return;
              }
              roadmapMode = _match_aux[1];
              roadmapRank[0] = _match_aux[1];
            }
            if (_match_aux[1] === SEGNO) {
              if (roadmapRank[1]) {
                error.msg = "[ROADMAP SEGNO ERROR 2] exceed (".concat(SEGNO, ") symbols repeats");
                return;
              }
              roadmapRank[1] = _match_aux[1];
            } else if (_match_aux[1] === TOCODA) {
              if (roadmapRank[2]) {
                error.msg = "[ROADMAP TOCODA ERROR 2] exceed (TO.CODA) symbols repeats";
                return;
              }
              roadmapRank[2] = _match_aux[1];
            } else if (_match_aux[1] === CODA) {
              if (roadmapRank[3]) {
                error.msg = "[ROADMAP CODA ERROR 2] exceed (".concat(CODA, ") symbols repeats");
                return;
              }
              roadmapRank[3] = _match_aux[1];
            } else if (_match_aux[1] === FINE) {
              if (roadmapRank[4]) {
                error.msg = "[ROADMAP FINE ERROR 2] exceed (FINE) symbols repeats";
                return;
              }
              roadmapRank[4] = _match_aux[1];
            }
          }
          var _ucase = _match_aux[1].toUpperCase();
          if (_match_aux[1] !== _ucase) {
            if (roadmapTokens.has(_ucase)) {
              error.msg = "[KEYWORD ERROR 2] keyword ".concat(_ucase, " is preserved for roadmap symbols");
              return;
            }
          }
          continue;
        }
        var _chord = getChordNotes(tokens[i]);
        if (_chord) {
          sequencer.push(_chord);
          continue;
        }
        error.msg = "[CHORD ERROR 1] invalid at location ".concat(i + 1, ": ").concat(tokens[i]);
        return;
      }
    }
    if (sequencer.length < beats) {
      error.msg = "[TIME SIGNATURE ERROR] numerator beats (".concat(beats, ") unreached");
      return;
    }
    if (voltaArr.length === 1) {
      error.msg = "[VOLTA BRACKET MATCHING ERROR] next volta bracket not found";
      return;
    }
    if (length > 0) {
      var te = tokens[length - 1];
      if (te.slice(-2) === DBL_BAR) {
        end = true;
      }
    }
    _sheetMusic.content = sheetMusic;
    for (var _i4 = 0, _syncFuncs = syncFuncs; _i4 < _syncFuncs.length; _i4++) {
      var _syncFuncs$_i = _slicedToArray(_syncFuncs[_i4], 2),
        _func = _syncFuncs$_i[0],
        _arg = _syncFuncs$_i[1];
      var _result = boombox.bass[_func](_arg);
      if (_result !== undefined) {
        error.msg = _result;
        return;
      }
    }
    var result = [sequencer, loopBackIndex, repeatCount, end, voltaMap, voltaArr, roadmap, roadmapVisited, roadmapRank];
    validArgs.add(result);
    return result;
  }
  function _freq(note) {
    var octave = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEF_OCTAVE;
    var a4 = 440;
    var semisFromA4 = (octave - 4) * 12 + (notes[note] - 1) - 9;
    return a4 * Math.pow(2, semisFromA4 / 12);
  }
  function playChord() {
    var chord = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : FAKE;
    var octave = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEF_OCTAVE;
    var duration = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : DEF_DURATION;
    var notes = getChordNotes(chord);
    _playSequencerChord(notes, octave, duration);
  }
  function playNote() {
    var note = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : FAKE;
    var octave = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEF_OCTAVE;
    var duration = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : DEF_DURATION;
    var volume = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : MAX_VOL;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = _freq(note, octave);
    osc.connect(gain);
    gain.connect(masterGain);
    var now = audioCtx.currentTime;
    var sustainVolume = volume > 0.3 ? 0.7 : MIN_VOL;
    gain.gain.value = MIN_VOL;
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.setValueAtTime(sustainVolume, now + (duration || 0.01));
    gain.gain.exponentialRampToValueAtTime(MIN_VOL, now + duration + 0.8);
    osc.addEventListener('ended', function () {
      osc.disconnect();
      gain.disconnect();
    });
    osc.start(now);
    osc.stop(now + duration + 0.9);
  }
  function _delay() {
    var ms = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : DEF_MSEC;
    var myCount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : -1;
    if (_sCount == myCount) {
      clearTimeout(currentTimeout);
      return new Promise(function (resolve) {
        currentTimeout = setTimeout(resolve, ms);
      });
    } else {
      return Promise.reject(new Error("PLAY_IN_PROGRESS"));
    }
  }
  function _playSequencerChord() {
    var sequencerChord = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : BM;
    var octave = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEF_OCTAVE;
    var duration = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : DEF_DURATION;
    var volume = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : MAX_VOL;
    if (sequencerChord != BM) {
      if (sequencerChord[1]) {
        playNote(sequencerChord[1], octave - 1, duration, volume);
      }
      var _iterator3 = _createForOfIteratorHelper(sequencerChord[0]),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var note = _step3.value;
          playNote(note, octave, duration, volume);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    } else {
      playNote(FAKE, MIN_OCTAVE, duration, MIN_VOL);
    }
  }
  function _saveSheetMusicToBASS() {
    return _saveSheetMusicToBASS2.apply(this, arguments);
  }
  function _saveSheetMusicToBASS2() {
    _saveSheetMusicToBASS2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var problem, _iterator5, _step5, field, lc_field, _problem5, jsonString, filename, options, handle, writable, isIOS, utf8Bytes, binaryString, base64Data, dataUri, a, blob, url, _a, _t2;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (!(Object.keys(_sheetMusic).length === 0 && _sheetMusic.constructor === Object)) {
              _context.n = 1;
              break;
            }
            problem = "[SAVEAS ERROR] no sheet music found when saving to .bass";
            return _context.a(2, problem);
          case 1:
            _iterator5 = _createForOfIteratorHelper(BASSBOARD_DB_FIELD);
            _context.p = 2;
            _iterator5.s();
          case 3:
            if ((_step5 = _iterator5.n()).done) {
              _context.n = 5;
              break;
            }
            field = _step5.value;
            lc_field = field.toLowerCase();
            if (lc_field in _sheetMusic) {
              _context.n = 4;
              break;
            }
            _problem5 = "".concat(field, ": is required, URL: is optional but recommended");
            return _context.a(2, _problem5);
          case 4:
            _context.n = 3;
            break;
          case 5:
            _context.n = 7;
            break;
          case 6:
            _context.p = 6;
            _t2 = _context.v;
            _iterator5.e(_t2);
          case 7:
            _context.p = 7;
            _iterator5.f();
            return _context.f(7);
          case 8:
            jsonString = JSON.stringify(_sheetMusic, null, 2);
            filename = "".concat(_sheetMusic.title, "_by_").concat(_sheetMusic.contributor, ".bass");
            if (!(isBoomboxOnWindow && 'showSaveFilePicker' in boombox)) {
              _context.n = 13;
              break;
            }
            options = {
              suggestedName: filename,
              types: [{
                description: 'BASS Music File',
                accept: {
                  '*/.bass': ['.bass']
                }
              }]
            };
            _context.n = 9;
            return boombox.showSaveFilePicker(options);
          case 9:
            handle = _context.v;
            _context.n = 10;
            return handle.createWritable();
          case 10:
            writable = _context.v;
            _context.n = 11;
            return writable.write(jsonString);
          case 11:
            _context.n = 12;
            return writable.close();
          case 12:
            oops("\uD83C\uDF1F Legend archived", 'success', {
              d1: 80,
              d2: 800
            });
            return _context.a(2);
          case 13:
            isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
            if (!isIOS) {
              _context.n = 14;
              break;
            }
            utf8Bytes = new TextEncoder().encode(jsonString);
            binaryString = Array.from(utf8Bytes, function (byte) {
              return String.fromCharCode(byte);
            }).join("");
            base64Data = btoa(binaryString);
            dataUri = "data:application/octet-stream;base64,".concat(base64Data);
            a = document.createElement('a');
            a.href = dataUri;
            a.download = filename;
            a.target = '_blank';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            return _context.a(2);
          case 14:
            blob = new Blob([jsonString], {
              type: 'application/octet-stream'
            });
            url = URL.createObjectURL(blob);
            _a = document.createElement('a');
            _a.href = url;
            _a.download = filename;
            document.body.appendChild(_a);
            _a.click();
            document.body.removeChild(_a);
            URL.revokeObjectURL(url);
            return _context.a(2);
          case 15:
            return _context.a(2);
        }
      }, _callee, null, [[2, 6, 7, 8]]);
    }));
    return _saveSheetMusicToBASS2.apply(this, arguments);
  }
  function _saveSheetMusicToPDF() {
    return _saveSheetMusicToPDF2.apply(this, arguments);
  }
  function _saveSheetMusicToPDF2() {
    _saveSheetMusicToPDF2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var iframe, _escapeHtml, printWindow, cleanedUp, cleanup, handleFocus;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            handleFocus = function _handleFocus() {
              setTimeout(cleanup, 100);
            };
            cleanup = function _cleanup() {
              if (cleanedUp) {
                return;
              }
              cleanedUp = true;
              boombox.removeEventListener('focus', handleFocus);
              printWindow.removeEventListener('afterprint', cleanup);
              if (iframe.parentNode) {
                iframe.remove();
              }
            };
            iframe = document.createElement('iframe');
            iframe.style.position = 'fixed';
            iframe.style.right = '0';
            iframe.style.bottom = '0';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = '0';
            iframe.style.visibility = 'hidden';
            document.body.appendChild(iframe);
            _escapeHtml = function _escapeHtml(text) {
              return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            };
            iframe.srcdoc = "\n        <!DOCTYPE html>\n        <html>\n        <head>\n        <meta charset=\"utf-8\">\n        <style>\n        body,\n        pre {\n            font-family: ui-monospace, SFMono-Regular, Consolas,\n                        \"Liberation Mono\", Menlo, monospace;\n        }\n        pre {\n            white-space: pre-wrap;\n            margin: 0;\n        }\n        @media print {\n            body,\n            pre {\n                color-adjust: exact;\n                -webkit-print-color-adjust: exact;\n            }\n        }\n        </style>\n        </head>\n        <body>\n        <pre>".concat(_escapeHtml(_sheetMusic.content), "</pre>\n        </body>\n        </html>");
            _context2.n = 1;
            return new Promise(function (resolve) {
              iframe.onload = resolve;
            });
          case 1:
            printWindow = iframe.contentWindow;
            cleanedUp = false;
            boombox.addEventListener('focus', handleFocus);
            printWindow.addEventListener('afterprint', cleanup);
            _context2.n = 2;
            return new Promise(requestAnimationFrame);
          case 2:
            printWindow.focus();
            printWindow.print();
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return _saveSheetMusicToPDF2.apply(this, arguments);
  }
  function _createOopsContainer() {
    var container = document.createElement('div');
    container.id = 'oopsContainer';
    container.className = 'oops-container';
    document.body.appendChild(container);
    return container;
  }
  function playSequencer(_x) {
    return _playSequencer.apply(this, arguments);
  }
  function _playSequencer() {
    _playSequencer = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(sequencerObj) {
      var myCount, sequencer, loopBackIndex, repeatCount, end, voltaMap, voltaArr, roadmap, roadmapVisited, roadmapRank, _sequencerObj, _sequencerObj$, problem, i, n, timeout, j, len, tempRepeatCount, tempRoadmapVisited, tempRank, f, _f;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (audioCtx) {
              _context3.n = 1;
              break;
            }
            oops("🎤 Sound check... one-two!", "warning");
            return _context3.a(2);
          case 1:
            _sCount += 1;
            myCount = _sCount;
            _isPlaying = true;
            sequencer = SMP_SEQUENCER;
            loopBackIndex = {};
            repeatCount = {};
            end = END;
            voltaMap = {};
            voltaArr = [];
            roadmap = {};
            roadmapVisited = {};
            roadmapRank = [];
            if (validArgs.has(sequencerObj)) {
              _sequencerObj = _slicedToArray(sequencerObj, 9);
              sequencer = _sequencerObj[0];
              loopBackIndex = _sequencerObj[1];
              repeatCount = _sequencerObj[2];
              _sequencerObj$ = _sequencerObj[3];
              end = _sequencerObj$ === void 0 ? END : _sequencerObj$;
              voltaMap = _sequencerObj[4];
              voltaArr = _sequencerObj[5];
              roadmap = _sequencerObj[6];
              roadmapVisited = _sequencerObj[7];
              roadmapRank = _sequencerObj[8];
              validArgs.delete(sequencerObj);
            } else {
              problem = "[SEQUENCER WARN] buildSequencer() not run, using default sequencer ".concat(JSON.stringify(SMP_SEQUENCER), " with tempo ").concat(BPM.val, " bpm");
              oops(problem, 'warning');
            }
            i = 0;
            n = sequencer.length;
            timeout = -1;
            if (!(audioCtx.state !== 'running')) {
              _context3.n = 2;
              break;
            }
            _context3.n = 2;
            return audioCtx.resume();
          case 2:
            oops('🤟', 'info', {
              d0: 1
            });
            playNote(FAKE, MIN_OCTAVE, STACKATO_LEGATO, MIN_VOL);
            _context3.n = 3;
            return _delay(DEF_MSEC, myCount);
          case 3:
            oops('✌️', 'info', {
              d0: 1
            });
            playNote(FAKE, MIN_OCTAVE, STACKATO_LEGATO, MIN_VOL);
            _context3.n = 4;
            return _delay(DEF_MSEC, myCount);
          case 4:
            oops('☝️', 'info', {
              d0: 1
            });
            playNote(FAKE, MIN_OCTAVE, STACKATO_LEGATO, MIN_VOL);
            _context3.n = 5;
            return _delay(DEF_MSEC, myCount);
          case 5:
            if (!(_isPlaying && myCount == _sCount && timeout < MMM_ENCORE)) {
              _context3.n = 20;
              break;
            }
            timeout += 1;
            i = 0;
            for (j = 0, len = voltaArr.length; j < len; j++) {
              voltaArr[j][0] = false;
            }
            tempRepeatCount = JSON.parse(JSON.stringify(repeatCount));
            tempRoadmapVisited = JSON.parse(JSON.stringify(roadmapVisited));
            tempRank = _toConsumableArray(roadmapRank);
          case 6:
            if (!(_isPlaying && myCount == _sCount && i < n)) {
              _context3.n = 17;
              break;
            }
            if (!(i in roadmap)) {
              _context3.n = 8;
              break;
            }
            f = getRoadmap(sequencer, roadmap, roadmapVisited, roadmapRank, i);
            if (!(f >= 0)) {
              _context3.n = 7;
              break;
            }
            i = f;
            return _context3.a(3, 6);
          case 7:
            if (!(f == -8 || f == -3)) {
              _context3.n = 8;
              break;
            }
            oops(getErrorMsg(), 'error');
            return _context3.a(2);
          case 8:
            if (!(i in voltaMap)) {
              _context3.n = 12;
              break;
            }
            if (voltaArr[voltaMap[i]][0]) {
              _context3.n = 10;
              break;
            }
            _playSequencerChord(sequencer[i], DEF_OCTAVE, STACKATO_LEGATO);
            _context3.n = 9;
            return _delay(DEF_MSEC, myCount);
          case 9:
            voltaArr[voltaMap[i]][0] = true;
            i += 1;
            _context3.n = 11;
            break;
          case 10:
            while (i < n && i in voltaMap && voltaArr[voltaMap[i]][0]) {
              i = voltaArr[voltaMap[i]][2];
            }
          case 11:
            _context3.n = 14;
            break;
          case 12:
            _playSequencerChord(sequencer[i], DEF_OCTAVE, STACKATO_LEGATO);
            _context3.n = 13;
            return _delay(DEF_MSEC, myCount);
          case 13:
            if (i in loopBackIndex) {
              if (repeatCount[i] > 0) {
                repeatCount[i] -= 1;
                i = loopBackIndex[i];
              } else {
                if (!end || i !== n - 1) {
                  repeatCount[i] = tempRepeatCount[i];
                }
                i += 1;
              }
            } else {
              i += 1;
            }
          case 14:
            if (!(i === n && n in roadmap)) {
              _context3.n = 16;
              break;
            }
            _f = getRoadmap(sequencer, roadmap, roadmapVisited, roadmapRank, i);
            if (!(_f >= 0)) {
              _context3.n = 15;
              break;
            }
            i = _f;
            return _context3.a(3, 6);
          case 15:
            if (!(_f == -8 || _f == -3)) {
              _context3.n = 16;
              break;
            }
            oops(getErrorMsg(), 'error');
            return _context3.a(2);
          case 16:
            _context3.n = 6;
            break;
          case 17:
            if (!_isPlaying) {
              _context3.n = 19;
              break;
            }
            if (!(end && (!(n - 1 in repeatCount) || repeatCount[n - 1] == 0) || timeout === MMM_ENCORE)) {
              _context3.n = 18;
              break;
            }
            oops('♪♫👏Whoohoo👏♫♪', 'info');
            return _context3.a(2);
          case 18:
            repeatCount = tempRepeatCount;
            roadmapRank = tempRank;
            roadmapVisited = tempRoadmapVisited;
            oops('📣Encore More🧢', 'info');
          case 19:
            _context3.n = 5;
            break;
          case 20:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _playSequencer.apply(this, arguments);
  }
  function setSaveAs(_x2) {
    return _setSaveAs.apply(this, arguments);
  }
  function _setSaveAs() {
    _setSaveAs = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(option) {
      var _problem6, problem;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            if (isBoomboxOnWindow) {
              _context4.n = 1;
              break;
            }
            _problem6 = "[SAVEAS ERROR] browser-only print support";
            return _context4.a(2, _problem6);
          case 1:
            if (!(option == "PDF")) {
              _context4.n = 3;
              break;
            }
            _context4.n = 2;
            return _saveSheetMusicToPDF();
          case 2:
            return _context4.a(2, _context4.v);
          case 3:
            if (!(option == "BASS")) {
              _context4.n = 5;
              break;
            }
            _context4.n = 4;
            return _saveSheetMusicToBASS();
          case 4:
            return _context4.a(2, _context4.v);
          case 5:
            problem = "please use SaveAs:PDF or SaveAs:BASS";
            return _context4.a(2, problem);
        }
      }, _callee4);
    }));
    return _setSaveAs.apply(this, arguments);
  }
  function getInstrument() {
    return instrument;
  }
  function setInstrument() {
    var inst = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : DEF_INST;
    var lc_inst = inst.toLowerCase();
    if (!DEF_SUPPORT_INST.has(lc_inst)) {
      var problem = "[SET INSTRUMENT ERROR] instrument ".concat(inst, " currently not supported");
      error.msg = problem;
      return problem;
    }
  }
  function setKey() {
    var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : EMPTY;
    var match = key.match(MUS_KEY);
    if (!match) {
      var problem = "[KEY ERROR] format: A (Major), Am (Minor), AHm (Harmonic Minor), AMm (Melodic Minor), A~>B (Transpose)";
      error.msg = problem;
      return problem;
    }
    var k1 = match[2] + (match[3] || '');
    var q1 = match[4] || '';
    var k2 = match[7] + (match[8] || '');
    var q2 = match[9] || '';
    if (k2 === "undefined") {
      return;
    }
    if (notes[k1] === undefined) {
      error.msg = "invalid key: ".concat(k1);
      return null;
    }
    if (notes[k2] === undefined) {
      error.msg = "invalid key: ".concat(k2);
      return null;
    }
    var semitones = notes[k2] - notes[k1] + OCTAVE_LENGTH;
    var third_note_semitone = 0;
    var sixth_note_semitone = 0;
    var seventh_note_semitone = 0;
    if (q1 === "" && q2 === "") {
      ;
    } else if (q1 !== "" && q2 !== "") {
      ;
      if (q1 === "m" && q2 === "Hm") {
        seventh_note_semitone += 1;
      } else if (q1 === "m" && q2 === "Mm") {
        sixth_note_semitone += 1;
        seventh_note_semitone += 1;
      } else if (q1 === "Hm" && q2 === "m") {
        seventh_note_semitone -= 1;
      } else if (q1 === "Hm" && q2 === "Mm") {
        sixth_note_semitone += 1;
      } else if (q1 === "Mm" && q2 === "m") {
        sixth_note_semitone -= 1;
        seventh_note_semitone -= 1;
      } else if (q1 === "Mm" && q2 === "Hm") {
        sixth_note_semitone -= 1;
      }
    } else if (q1 === "") {
      if (q2 === "m") {
        third_note_semitone -= 1;
        sixth_note_semitone -= 1;
        seventh_note_semitone -= 1;
      } else if (q2 === "Hm") {
        third_note_semitone -= 1;
        sixth_note_semitone -= 1;
      } else if (q2 === "Mm") {
        third_note_semitone -= 1;
      }
    } else if (q2 === "") {
      if (q1 === "m") {
        third_note_semitone += 1;
        sixth_note_semitone += 1;
        seventh_note_semitone += 1;
      } else if (q1 === "Hm") {
        third_note_semitone += 1;
        sixth_note_semitone += 1;
      } else if (q1 === "Mm") {
        third_note_semitone += 1;
      }
    }
    transpose = [semitones, third_note_semitone + OCTAVE_LENGTH, sixth_note_semitone + OCTAVE_LENGTH, seventh_note_semitone + OCTAVE_LENGTH];
  }
  function stopSequencer() {
    _sCount = 0;
    _isPlaying = false;
  }
  function setTempo(bpm) {
    var convert = Number(bpm);
    if (Number.isNaN(convert)) {
      var problem = "[SET TEMPO ERROR] conversion failed: \"".concat(bpm, "\" is invalid");
      error.msg = problem;
      return problem;
    }
    if (!Number.isInteger(convert) || convert < MIN_TEMPO || convert > MAX_TEMPO) {
      var _problem = "[TEMPO ERROR] bpm is a whole number between ".concat(MIN_TEMPO, " and ").concat(MAX_TEMPO);
      error.msg = _problem;
      return _problem;
    }
    BPM.val = convert;
  }
  function setOctave(oct) {
    var convert = Number(oct);
    if (Number.isNaN(convert)) {
      var problem = "[SET OCTAVE ERROR] conversion failed: \"".concat(oct, "\" is invalid");
      error.msg = problem;
      return problem;
    }
    if (!Number.isInteger(convert) || convert < MIN_OCTAVE || convert > MAX_OCTAVE) {
      var _problem2 = "[SET OCTAVE ERROR] default octave is a whole number between ".concat(MIN_OCTAVE, " and ").concat(MAX_OCTAVE);
      error.msg = _problem2;
      return _problem2;
    }
    DEF_OCTAVE = convert;
  }
  function getOctave() {
    return DEF_OCTAVE;
  }
  function getTempo() {
    return BPM.val;
  }
  function getSampleTestCase() {
    return SMP_TESTCASE;
  }
  function getMaxSheetLength() {
    return MAX_SHEET_LENGTH;
  }
  function setSustain(d) {
    if (d == "Yes") {
      PULSE_FLAG = false;
    } else if (d == "No") {
      PULSE_FLAG = true;
    } else {
      var problem = "[SUSTAIN SETTING ERROR] use Sustain:Yes or Sustain:No";
      error.msg = problem;
      return problem;
    }
  }
  function setRoadmap(d) {
    if (d === "OnRepeat") {
      DEF_ROADMAP_VISITED = 0;
    } else {
      var problem = "[ROADMAP SETTING ERROR] use Roadmap:OnRepeat only";
      error.msg = problem;
      return problem;
    }
  }
  function setClassical(d) {
    if (d == "No") {
      CLASSICAL = false;
    } else if (d == "Yes") {
      CLASSICAL = true;
    } else {
      var problem = "[CLASSICAL SETTING ERROR] use Classical:Yes or Classical:No";
      error.msg = problem;
      return problem;
    }
  }
  function setEncore(n) {
    var convert = Number(n);
    if (Number.isNaN(convert)) {
      var problem = "[SET ENCORE ERROR] conversion failed: \"".concat(n, "\" is invalid");
      error.msg = problem;
      return problem;
    }
    if (!Number.isInteger(convert) || convert < MIN_ENCORE || convert > MAX_ENCORE) {
      var _problem3 = "[ENCORE ERROR] encore is a whole number between ".concat(MIN_ENCORE, " and ").concat(MAX_ENCORE);
      error.msg = _problem3;
      return _problem3;
    }
    MMM_ENCORE = convert;
  }
  function getClassical() {
    return CLASSICAL;
  }
  function getSustain() {
    return PULSE_FLAG;
  }
  function getDuration() {
    return DEF_DURATION;
  }
  function getGuitarNote() {
    var st = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 6;
    var fret = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    var MIN_FRETS = 0;
    var MAX_FRETS = 38;
    if (typeof fret !== 'number' || !Number.isInteger(fret) || fret < MIN_FRETS || fret > MAX_FRETS || typeof st !== 'number' || !Number.isInteger(st) || st < 1 || st > 6) {
      var problem = "[getGuitarNote ERROR] invalid parameters: fret = ".concat(fret, ", st = ").concat(st);
      error.msg = problem;
      return problem;
    }
    var lookup_note;
    switch (st) {
      case 6:
        {
          lookup_note = notes['E'];
          break;
        }
      case 5:
        {
          lookup_note = notes['A'];
          break;
        }
      case 4:
        {
          lookup_note = notes['D'];
          break;
        }
      case 3:
        {
          lookup_note = notes['G'];
          break;
        }
      case 2:
        {
          lookup_note = notes['B'];
          break;
        }
      case 1:
        {
          lookup_note = notes['E'];
          break;
        }
      default:
        {
          var _problem4 = "[getGuitarNote ERROR] invalid string: ".concat(st, ", use 1-6");
          error.msg = _problem4;
          return _problem4;
        }
    }
    var calculated_lookup_note = (lookup_note + fret) % OCTAVE_LENGTH || OCTAVE_LENGTH;
    var octave_offset = 0;
    if (calculated_lookup_note < lookup_note) {
      octave_offset += 1;
    }
    return [notes[calculated_lookup_note], octave_offset];
  }
  function getVersion() {
    return VERSION;
  }
  function hasComment() {
    return cmtExist;
  }
  function getRoadmapStatus() {
    return roadmapMode;
  }
  function getRoadmap(sequencer, roadmap, roadmapVisited, roadmapRank, i) {
    if (!(i in roadmap) || !sequencer || sequencer.length <= 0) {
      return -4;
    }
    while (roadmapRank.length && !roadmapRank[0]) {
      roadmapRank.shift();
    }
    if (roadmapRank.length == 0) {
      return -7;
    }
    var PF = roadmap[i];
    if (roadmapVisited[PF] === 0) {
      roadmapVisited[PF] += 1;
      return -1;
    } else if (roadmapVisited[PF] === MAX_ROADMAP_VISITED) {
      return -2;
    }
    roadmapVisited[PF] += 1;
    var cmode = getRoadmapStatus();
    if (!cmode || PF === SEGNO && !cmode.includes(DS) || PF === CODA && !cmode.includes(_CODA_) || PF === TOCODA && !cmode.includes(_CODA_) || PF !== SEGNO && PF !== CODA && PF !== TOCODA && !cmode.includes(PF)) {
      error.msg = "[ROADMAP RUNTIME ERROR] see (".concat(PF, ") usage");
      return -3;
    }
    if (PF === roadmapRank[0]) {
      roadmapRank.shift();
      if (PF === FINE) {
        return sequencer.length;
      } else if (PF === SEGNO) {
        return roadmap[SEGNO];
      } else if (PF === CODA) {
        return roadmap[CODA];
      } else if (PF === TOCODA) {
        if (!(CODA in roadmap)) {
          error.msg = "[ROADMAP RUNTIME ERROR] CODA symbol (".concat(CODA, ") not found");
          return -8;
        }
        return roadmap[CODA];
      } else if (PF === DC || PF === DCALCODA || PF === DCALFINE) {
        return 0;
      } else if (PF === DS || PF === DSALCODA || PF === DSALFINE) {
        if (!(SEGNO in roadmap)) {
          error.msg = "[ROADMAP RUNTIME ERROR] SEGNO symbol (".concat(SEGNO, ") not found");
          return -8;
        }
        return roadmap[SEGNO];
      } else {
        return -5;
      }
    } else {
      return -6;
    }
  }
  function aftermath() {
    var asyncInvoke = false;
    var _iterator4 = _createForOfIteratorHelper(asyncFuncs),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var _step4$value = _slicedToArray(_step4.value, 2),
          func = _step4$value[0],
          arg = _step4$value[1];
        var result = boombox.bass[func](arg);
        result.then(function (data) {
          if (data) {
            oops("".concat(data), 'warning');
          }
        }).catch(function (exp) {
          if (exp.name === 'AbortError') {
            oops("Masterpiece in hand, bassboard understands", 'info');
          } else {
            oops("".concat(exp), 'error');
          }
        });
        if (!asyncInvoke) {
          asyncInvoke = true;
        }
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    return asyncInvoke;
  }
  function isPlaying() {
    return _isPlaying;
  }
})(typeof window !== "undefined" ? window : void 0);
