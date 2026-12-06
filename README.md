bass.js (<!--version-->v14.2.2<!--/version-->)
=======

A music sequencer library, written in javascript.

Process common musical notations.

Demo
----

https://skujp.github.io/music

Installation (choose one)
-------------------------

**1. Browser (Full)**

Download the latest minified ```bass.js``` from CDN, build a sequencer and playback via button click...

```html
<script src="https://cdn.jsdelivr.net/gh/skujp/music@14.2.2/bass.js"></script>
<script> var s = bass.buildSequencer('3/4 | A B C ||'); </script>
<button type="button" 
		onclick="this.style.display='none';
				 bass.playSequencer(s).catch(function(e) {bass.stopSequencer()})">Play</button>
```

**2. NPM (Minimal) (Attach Audio Separately)**

Install `bass-sequencer` and `node-web-audio-api`...

```shell
npm install bass-sequencer
npm install node-web-audio-api
```

Then connect them, build a sequencer, and playback...

```javascript
const bass = require('bass-sequencer'); // for ESM, use const { default: bass } = await import('bass-sequencer');
const { AudioContext } = require('node-web-audio-api');
bass.ssup(AudioContext).catch(function (e) {console.error(e)}); // for Linux with ALSA driver, use: bass.ssup(AudioContext, true)
var s = bass.buildSequencer('3/4 | D E F ||');
bass.playSequencer(s).catch(function (e) {bass.stopSequencer()});
```

**3. The B3 Bass Boombox Shell (Full)**

For Windows 10/11:
[![Download from the Microsoft Store](https://get.microsoft.com/images/en-us%20dark.svg)](https://get.microsoft.com/installer/download/9npgf3jj82xp?referrer=appbadge)

For MacOS, Linux, or others:
Download zip file from Github release, extract, and run `b3` command from command line interface
https://github.com/skujp/music/releases/

Advanced
--------

For debugging if `buildSequencer` returns `undefined`...

```javascript
bass.getErrorMsg();
```

To stop playing the sequencer at any time...

```javascript
bass.stopSequencer();
```

To see the full manual...

```javascript
console.log('',bass.help());
```

To play a chord...

```javascript
bass.playChord(chordName, octave, duration);

/*
	Plays a musical chord

	chordName
		any of the following chords are supported:
		m aug dim maj7 7 m7 mmaj7 m7b5 7b5 dim7 sus sus2 sus4 add9 5 maj9 6 9 / maug
	
	octave
		an integer number between 0 - 8,
		by default it is set to 4 like middle C in a common piano
	
	duration
		in seconds,
		by default it is set to 1

	Example: bass.playChord('Gmaj7') or bass.playChord('Gmaj7',4,1)
 
*/
```

To get chord notes...

```javascript
bass.getChordNotes(chordName);

/*
	Returns notes for a musical chord
	
	Example: bass.getChordNotes('G/F') returns [['G','B','D'],"F"]
*/
```

To play a note...

```javascript
bass.playNote(noteName, octave, duration, volume);

/*
	Plays a musical note

	noteName
		one of the following 12 notes in a common musical scale:
		C C#/Db D D#/Eb E F F#/Gb G G#/Ab A A#/Bb B 
	
	octave
		see above

	duration
		see above

	volume
		a float number between 0.0001 and 1
		1 is maximum volume (100%)
		0.0001 is minimum volume (~0%)

	Example: bass.playNote('Gb') or bass.playNote('Gb', 4, 1, 1)
*/
```

Compatibility
-------------

Works for all **ES6-compatible** browsers.

For legacy browsers, use `bass.es5.js`. See demo below...

https://skujp.github.io/music/src/browser/es5/

Development
-----------

See `src`.

Frontend: option 1.

Backend: option 2.

Package: option 3 or *.tgz* Github release

Test 'em all!

Bonus
-----

*| BASS-lite for android and macos is now available on Github release.*

*|| B3 Shell is now available on Microsoft Store.*

*||| BASS-browser-addon is now available on Github release (developer mode), and Microsoft Edge Add-ons*

*|||| bass.js browser emulator is now available (AI experimental). See demo below...*

*https://skujp.github.io/music/src/apps/emulator/*

Contact
-------

Feel free to email me at: (listed in manual section V, demo website).

Or X/Twitter: @bassthemusic101 (The Music 101).