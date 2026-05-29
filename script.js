<div class="container">

  <h1>Universal Suno AI Music DNA Engine</h1>
  <p class="subtitle">Create new musical species from emotion, sound, structure, lyrics, and lovechild DNA.</p>

  <div class="section">
    <h2>❤️ Lovechild Creator</h2>

    <input type="text" id="parentA" placeholder="Parent A: song, artist, genre, style">
    <textarea id="parentATraits" placeholder="What should we inherit from Parent A? groove, vocals, emotion, chorus, production, lyrics..."></textarea>

    <input type="text" id="parentB" placeholder="Parent B: song, artist, genre, style">
    <textarea id="parentBTraits" placeholder="What should we inherit from Parent B? rhythm, hooks, atmosphere, structure, replay value..."></textarea>

    <input type="text" id="parentC" placeholder="Parent C optional: extra mutation source">

    <label>Lovechild Evolution Level: <span id="evolutionValue">3</span></label>
    <input type="range" id="evolutionLevel" min="1" max="5" value="3">

    <textarea id="lovechildGoal" placeholder="What should the final lovechild become? emotional anthem, dark club hit, cinematic ballad, wild new genre..."></textarea>

    <button id="lovechildBtn">Make a Lovechild</button>

    <h2>Lovechild DNA Output</h2>
    <textarea id="lovechildOutput"></textarea>
    <div id="lovechildCount">0 characters</div>
    <button onclick="copyText('lovechildOutput')">Copy Lovechild DNA</button>
  </div>

  <div class="section">
    <h2>1. What are we creating?</h2>
    <input type="text" id="song" placeholder="Song reference, optional">
    <input type="text" id="artist" placeholder="Artist reference, optional">
    <input type="text" id="styleReference" placeholder="Style / genre idea">
    <input type="text" id="soundReference" placeholder="Make it feel like...">
  </div>

  <div class="section">
    <h2>2. Human Emotion</h2>
    <textarea id="emotionalUniverse" placeholder="What should the listener feel?"></textarea>
    <textarea id="listenerPsychology" placeholder="What should make them replay it?"></textarea>
    <textarea id="sonicTexture" placeholder="What kind of sound texture? warm, dark, dreamy, raw, cinematic..."></textarea>
  </div>

  <div class="section">
    <h2>3. Movement & Energy</h2>
    <textarea id="rhythmicIdentity" placeholder="How should the body move? dancing, floating, marching, hypnotic, explosive..."></textarea>
    <textarea id="energyCurve" placeholder="How should the song grow? intimate verse, huge chorus, final explosion..."></textarea>
    <input type="number" id="bpm" placeholder="Exact BPM, optional">
  </div>

  <div class="section">
    <h2>4. Sound World</h2>
    <textarea id="instrumentation" placeholder="Instruments: piano, strings, kaval, choir, electric guitar, 808 bass..."></textarea>
    <textarea id="culturalInspiration" placeholder="Cultural flavor: Balkan, Arabic, Latin, Nordic, African, Japanese..."></textarea>
    <textarea id="productionStyle" placeholder="Production style: radio-ready, lo-fi, cinematic, analog, polished, raw..."></textarea>
  </div>

  <div class="section">
    <h2>5. Voice & Performance</h2>
    <textarea id="vocalPersonality" placeholder="Vocal character: fragile, powerful, soulful, intimate, choir-like, aggressive..."></textarea>
    <textarea id="commercialTarget" placeholder="Goal: radio hit, festival anthem, cinematic soundtrack, viral hook, emotional ballad..."></textarea>
    <textarea id="experimentalMutation" placeholder="Wild idea / mutation: folk + cyberpunk, gospel + industrial, orchestral trap..."></textarea>
  </div>

  <div class="section">
    <h2>6. Lyrics Soul</h2>
    <textarea id="lyricTheme" placeholder="What is the song about?"></textarea>
    <textarea id="storyWorld" placeholder="Who is singing, to whom, and what happened?"></textarea>
    <textarea id="imagery" placeholder="Images: sun, night, ocean, fire, scars, city lights, stars..."></textarea>
    <textarea id="languageMode" placeholder="Language mode: English, Bulgarian parallel, bilingual chorus..."></textarea>
    <input type="text" id="songStructure" placeholder="Structure, optional">
  </div>

  <button id="generateBtn">Generate Music DNA Prompts</button>
  <button id="lyricsBtn">Generate Actual Lyrics</button>
  <button id="experimentBtn">Experiment / Mutate</button>
  <button onclick="resetEngine()">Reset Engine</button>

  <div id="experimentDisplay">Experiment Mutation: None</div>

  <div class="output-section">
    <h2>Style of Music Prompt</h2>
    <textarea id="styleOutput"></textarea>
    <div id="styleCount">0 characters</div>
    <button onclick="copyText('styleOutput')">Copy Style Prompt</button>

    <h2>Meta Prompt</h2>
    <textarea id="metaOutput"></textarea>
    <div id="metaCount">0 characters</div>
    <button onclick="copyText('metaOutput')">Copy Meta Prompt</button>

    <h2>Lyrics Prompt</h2>
    <textarea id="lyricsOutput"></textarea>
    <div id="lyricsCount">0 characters</div>
    <button onclick="copyText('lyricsOutput')">Copy Lyrics Prompt</button>

    <h2>Combined Suno Lyrics Box</h2>
    <textarea id="combinedLyricsOutput"></textarea>
    <div id="combinedCount">0 / 1024 characters</div>
    <button onclick="copyText('combinedLyricsOutput')">Copy Combined Lyrics Box</button>

    <h2>Generated English Lyrics</h2>
    <textarea id="englishLyricsOutput"></textarea>
    <div id="englishLyricsCount">0 characters</div>
    <button onclick="copyText('englishLyricsOutput')">Copy English Lyrics</button>

    <h2>Generated Bulgarian Parallel Lyrics</h2>
    <textarea id="bulgarianLyricsOutput"></textarea>
    <div id="bulgarianLyricsCount">0 characters</div>
    <button onclick="copyText('bulgarianLyricsOutput')">Copy Bulgarian Lyrics</button>
  </div>

</div>