(function () {
  'use strict';

  const STORAGE_KEYS = {
    stats: 'infinite_sudoku_stats_v1',
    savedGame: 'infinite_sudoku_saved_v1',
    theme: 'infinite_sudoku_theme_v1',
    lang: 'infinite_sudoku_lang_v1'
  };

  const LEVEL_KEYS = ['easy', 'normal', 'hard'];
  const SUPPORTED_LANGS = ['es', 'en', 'de'];

  const I18N = {
    es: {
      pageTitle: 'Infinite Sudoku — Fácil, Normal y Difícil',
      goHome: 'Ir al inicio',
      brandSubtitle: 'Tableros únicos sin fin',
      totalSolvedTitle: 'Total de tableros resueltos',
      solvedLabel: 'Resueltos',
      streakTitle: 'Racha actual de victorias',
      streakLabel: 'Racha',
      languageSelectorAria: 'Idioma',
      themeSwitcherAria: 'Tema visual',
      themeLight: 'Claro',
      themeLightTitle: 'Modo claro',
      themeDark: 'Dark',
      themeDarkTitle: 'Modo oscuro (Dark)',
      themeBlack: 'Negro',
      themeBlackTitle: 'Modo negro puro',
      homeAria: 'Inicio de Sudoku',
      heroBadge: 'Generador Infinito • Soluciones Únicas',
      heroTitle: 'Entrena tu mente. Tableros infinitos al instante.',
      heroCopy: 'Disfruta un Sudoku limpio, rápido y sin distracciones. Cada partida se crea al momento con solución única garantizada en Fácil, Normal o Difícil.',
      playRandomLevel: 'Jugar Nivel Aleatorio',
      exploreLevels: 'Elegir dificultad',
      trustFree: '✓ 100% Gratis y sin límites',
      trustNoSignup: '✓ Sin registro ni descargas',
      trustUnique: '✓ Solución única verificada',
      showcaseLive: 'Vista previa 9×9',
      showcaseInfinite: 'Infinito',
      showcaseStat1Label: 'Generación',
      showcaseStat1Val: '< 5 ms',
      showcaseStat2Label: 'Niveles',
      showcaseStat3Label: 'Temas',
      showcaseStat3Val: 'Claro / Dark / Negro',
      levelsAria: 'Niveles de dificultad',
      chooseDifficulty: 'Elige tu dificultad',
      chooseDifficultySub: 'Partidas ilimitadas en cada nivel — cada clic genera un desafío nuevo.',
      infiniteGames: '∞ Partidas infinitas',
      level1: 'Nivel 1',
      level2: 'Nivel 2',
      level3: 'Nivel 3',
      easyClues: '40–44 pistas',
      normalClues: '32–36 pistas',
      hardClues: '25–28 pistas',
      easyLabel: 'Fácil',
      normalLabel: 'Normal',
      hardLabel: 'Difícil',
      easyMarketingTag: 'Ideal para empezar',
      normalMarketingTag: 'El más jugado',
      hardMarketingTag: 'Reto maestro',
      easyDesc: 'Calentamiento suave con bastantes números iniciales. Ideal para partidas rápidas y relajadas.',
      normalDesc: 'Sudoku clásico equilibrado con deducción lógica constante y ritmo fluido.',
      hardDesc: 'Pocas pistas y análisis profundo para quienes buscan un reto mental exigente.',
      bestTimeLabel: 'Mejor tiempo',
      startEasy: 'Iniciar Fácil',
      startNormal: 'Iniciar Normal',
      startHard: 'Iniciar Difícil',
      benefitsAria: 'Ventajas del juego',
      benefitsTitle: 'Diseñado para concentrarte y disfrutar',
      benefit1Title: 'Tableros infinitos reales',
      benefit1Desc: 'Algoritmo en tiempo real que crea partidas nuevas con solución única verificada cada vez.',
      benefit2Title: 'Flujo ágil y notas inteligentes',
      benefit2Desc: 'Resaltado de fila, columna y bloque, notas de lápiz automáticas, pistas y atajos de teclado.',
      benefit3Title: 'Claro, Dark o Negro puro',
      benefit3Desc: 'Cambia al instante entre modo claro, oscuro o negro puro para jugar cómodo de día o de noche.',
      ctaTitle: '¿Listo para superar tu mejor tiempo?',
      ctaSub: 'Lanza una partida aleatoria ahora o elige tu nivel favorito en un segundo.',
      ctaAction: 'Jugar ahora al azar',
      resumeAria: 'Reanudar partida guardada',
      gameInProgress: 'Partida en curso',
      discard: 'Descartar',
      resumeGame: 'Continuar',
      boardAria: 'Tablero de Sudoku',
      homeBtn: 'Inicio',
      mistakesTitle: 'Errores cometidos',
      mistakesLabel: 'Errores',
      timeTitle: 'Tiempo transcurrido',
      timeLabel: 'Tiempo',
      pauseAria: 'Pausar juego',
      pauseTitle: 'Pausar / Reanudar',
      newBoard: 'Nuevo tablero',
      newBoardTitle: 'Generar un nuevo tablero en este nivel',
      randomLevelBtn: 'Nivel aleatorio',
      randomLevelTitle: 'Elegir un nivel aleatorio y generar tablero',
      gridAria: 'Cuadrícula de Sudoku 9 por 9',
      pauseHeading: 'Juego en pausa',
      pauseSub: 'Tómate un respiro. Tu cronómetro está detenido.',
      resumeBtn: 'Reanudar',
      controlsAria: 'Controles del juego',
      undoTitle: 'Deshacer (Ctrl+Z / Z)',
      undoBtn: 'Deshacer',
      eraseTitle: 'Borrar celda (Retroceso)',
      eraseBtn: 'Borrar',
      notesTitle: 'Activar notas de lápiz (N)',
      notesBtn: 'Notas',
      notesOn: 'SÍ',
      notesOff: 'NO',
      hintTitle: 'Revelar celda seleccionada (H)',
      hintBtn: 'Pista',
      numpadAria: 'Teclado numérico',
      shortcutsTitle: 'Atajos de teclado',
      shortcutPlace: 'Colocar número',
      shortcutArrowsKey: 'Flechas',
      shortcutMove: 'Mover celda',
      shortcutNotes: 'Notas de lápiz',
      shortcutUndo: 'Deshacer',
      shortcutHint: 'Pista',
      footerBrand: 'Infinite Sudoku • Lógica clásica 9×9',
      victoryTitle: '¡Tablero resuelto!',
      hintsLabel: 'Pistas',
      nextRandomPuzzle: 'Siguiente tablero aleatorio',
      backToHome: 'Volver al inicio',
      cluesUnit: 'pistas',
      resumeSummaryTpl: 'Tablero {level} • {filled}/81 completadas • {time}',
      victoryNewBestTpl: '¡Nuevo récord personal en {level}!',
      victoryReady: '¿Listo para otro tablero recién generado?',
      cellAriaTpl: 'Fila {row} Columna {col}',
      musicBarAria: 'Reproductor de música clásica MIDI',
      musicPlayAria: 'Reproducir o pausar música',
      musicPlayTitle: 'Reproducir / Pausar MIDI',
      musicKicker: 'Clásicas sin copyright • Audio Acústico + MP3',
      musicSelectLabel: 'Obra clásica',
      trackElise: 'Para Elisa — Beethoven',
      trackBach: 'Preludio en Do Mayor — Bach',
      trackSatie: 'Gymnopédie N.º 1 — Satie',
      trackCanon: 'Canon en Re — Pachelbel',
      trackEliseShort: 'Para Elisa',
      trackBachShort: 'Preludio en Do Mayor (BWV 846)',
      trackSatieShort: 'Gymnopédie N.º 1',
      trackCanonShort: 'Canon en Re',
      musicNextAria: 'Siguiente obra',
      musicNextTitle: 'Siguiente obra',
      musicTimbreLabel: 'Sonido acústico',
      timbrePiano: 'Piano de Cola',
      timbreStrings: 'Cuerdas Suaves',
      timbreHarp: 'Arpa Acústica',
      timbreChiptune: '8-Bit Retro',
      musicMp3Btn: '+ MP3',
      musicMp3Title: 'Cargar archivo MP3 liviano desde tu dispositivo',
      musicMp3Source: 'MP3 Local',
      musicVolumeTitle: 'Volumen'
    },
    en: {
      pageTitle: 'Infinite Sudoku — Easy, Normal & Hard',
      goHome: 'Go to Home',
      brandSubtitle: 'Endless unique puzzles',
      totalSolvedTitle: 'Total puzzles solved',
      solvedLabel: 'Solved',
      streakTitle: 'Current win streak',
      streakLabel: 'Streak',
      languageSelectorAria: 'Language',
      themeSwitcherAria: 'Visual theme',
      themeLight: 'Light',
      themeLightTitle: 'Light mode',
      themeDark: 'Dark',
      themeDarkTitle: 'Dark slate mode',
      themeBlack: 'Black',
      themeBlackTitle: 'Pure AMOLED black mode',
      homeAria: 'Sudoku Home',
      heroBadge: 'Infinite Procedural Generator • Unique Solutions',
      heroTitle: 'Train your mind. Infinite puzzles on demand.',
      heroCopy: 'Enjoy a crisp, fast, distraction-free Sudoku. Every game is generated live with a verified unique solution in Easy, Normal, or Hard.',
      playRandomLevel: 'Play Random Level',
      exploreLevels: 'Choose difficulty',
      trustFree: '✓ 100% Free & unlimited',
      trustNoSignup: '✓ No sign-up required',
      trustUnique: '✓ Verified unique solution',
      showcaseLive: '9×9 Preview',
      showcaseInfinite: 'Infinite',
      showcaseStat1Label: 'Generation',
      showcaseStat1Val: '< 5 ms',
      showcaseStat2Label: 'Levels',
      showcaseStat3Label: 'Themes',
      showcaseStat3Val: 'Light / Dark / Black',
      levelsAria: 'Difficulty Levels',
      chooseDifficulty: 'Choose Your Difficulty',
      chooseDifficultySub: 'Unlimited boards per level — every click creates a brand-new challenge.',
      infiniteGames: '∞ Infinite Games',
      level1: 'Level 1',
      level2: 'Level 2',
      level3: 'Level 3',
      easyClues: '40–44 clues',
      normalClues: '32–36 clues',
      hardClues: '25–28 clues',
      easyLabel: 'Easy',
      normalLabel: 'Normal',
      hardLabel: 'Hard',
      easyMarketingTag: 'Best to start',
      normalMarketingTag: 'Most popular',
      hardMarketingTag: 'Master challenge',
      easyDesc: 'Gentle warm-up with plenty of starting numbers. Great for quick, relaxing solves.',
      normalDesc: 'Balanced classic Sudoku with steady logical deduction and satisfying flow.',
      hardDesc: 'Sparse clues and deeper scanning for players who love a serious mental workout.',
      bestTimeLabel: 'Best Time',
      startEasy: 'Start Easy Game',
      startNormal: 'Start Normal Game',
      startHard: 'Start Hard Game',
      benefitsAria: 'Why Infinite Sudoku',
      benefitsTitle: 'Built for deep focus and effortless flow',
      benefit1Title: 'True infinite generation',
      benefit1Desc: 'Real-time solver engine creates fresh boards with a verified unique solution every single time.',
      benefit2Title: 'Pro controls & smart notes',
      benefit2Desc: 'Row, column and box highlights, auto-clearing pencil notes, hints, undo, and keyboard shortcuts.',
      benefit3Title: 'Light, Dark or Pure Black',
      benefit3Desc: 'Switch instantly between Light, Dark slate, or pure Black mode for day or late-night sessions.',
      ctaTitle: 'Ready to beat your best time?',
      ctaSub: 'Launch a random level right away or pick your favorite difficulty below.',
      ctaAction: 'Play Random Now',
      resumeAria: 'Resume saved game',
      gameInProgress: 'Game in progress',
      discard: 'Discard',
      resumeGame: 'Resume Game',
      boardAria: 'Sudoku Board',
      homeBtn: 'Home',
      mistakesTitle: 'Mistakes made',
      mistakesLabel: 'Mistakes',
      timeTitle: 'Elapsed time',
      timeLabel: 'Time',
      pauseAria: 'Pause game',
      pauseTitle: 'Pause / Resume',
      newBoard: 'New Board',
      newBoardTitle: 'Generate a new random puzzle at this level',
      randomLevelBtn: 'Random Level',
      randomLevelTitle: 'Pick a random level and generate a new puzzle',
      gridAria: '9 by 9 Sudoku grid',
      pauseHeading: 'Game Paused',
      pauseSub: 'Take a breather. Your timer is stopped.',
      resumeBtn: 'Resume',
      controlsAria: 'Game controls',
      undoTitle: 'Undo (Ctrl+Z / Z)',
      undoBtn: 'Undo',
      eraseTitle: 'Erase cell (Backspace)',
      eraseBtn: 'Erase',
      notesTitle: 'Toggle pencil notes (N)',
      notesBtn: 'Notes',
      notesOn: 'ON',
      notesOff: 'OFF',
      hintTitle: 'Reveal selected cell (H)',
      hintBtn: 'Hint',
      numpadAria: 'Number pad',
      shortcutsTitle: 'Keyboard Shortcuts',
      shortcutPlace: 'Place number',
      shortcutArrowsKey: 'Arrows',
      shortcutMove: 'Move cell',
      shortcutNotes: 'Toggle Notes',
      shortcutUndo: 'Undo',
      shortcutHint: 'Hint',
      footerBrand: 'Infinite Sudoku • Classic 9×9 Logic',
      victoryTitle: 'Puzzle Solved!',
      hintsLabel: 'Hints',
      nextRandomPuzzle: 'Next Random Puzzle',
      backToHome: 'Back to Home',
      cluesUnit: 'clues',
      resumeSummaryTpl: '{level} puzzle • {filled}/81 filled • {time}',
      victoryNewBestTpl: 'New personal best for {level}!',
      victoryReady: 'Ready for another freshly generated board?',
      cellAriaTpl: 'Row {row} Column {col}',
      musicBarAria: 'Classical MIDI music player',
      musicPlayAria: 'Play or pause music',
      musicPlayTitle: 'Play / Pause MIDI',
      musicKicker: 'Public domain classics • Acoustic + MP3',
      musicSelectLabel: 'Classical piece',
      trackElise: 'Für Elise — Beethoven',
      trackBach: 'Prelude in C Major — Bach',
      trackSatie: 'Gymnopédie No. 1 — Satie',
      trackCanon: 'Canon in D — Pachelbel',
      trackEliseShort: 'Für Elise',
      trackBachShort: 'Prelude in C Major (BWV 846)',
      trackSatieShort: 'Gymnopédie No. 1',
      trackCanonShort: 'Canon in D',
      musicNextAria: 'Next piece',
      musicNextTitle: 'Next piece',
      musicTimbreLabel: 'Acoustic sound',
      timbrePiano: 'Grand Piano',
      timbreStrings: 'Warm Strings',
      timbreHarp: 'Concert Harp',
      timbreChiptune: '8-Bit Retro',
      musicMp3Btn: '+ MP3',
      musicMp3Title: 'Load a lightweight MP3 file from your device',
      musicMp3Source: 'Local MP3',
      musicVolumeTitle: 'Volume'
    },
    de: {
      pageTitle: 'Infinite Sudoku — Leicht, Normal & Schwer',
      goHome: 'Zur Startseite',
      brandSubtitle: 'Endlose einzigartige Rätsel',
      totalSolvedTitle: 'Insgesamt gelöste Rätsel',
      solvedLabel: 'Gelöst',
      streakTitle: 'Aktuelle Siegesserie',
      streakLabel: 'Serie',
      languageSelectorAria: 'Sprache',
      themeSwitcherAria: 'Design-Modus',
      themeLight: 'Hell',
      themeLightTitle: 'Helles Design',
      themeDark: 'Dark',
      themeDarkTitle: 'Dunkles Design (Dark)',
      themeBlack: 'Schwarz',
      themeBlackTitle: 'Reines Schwarz (AMOLED)',
      homeAria: 'Sudoku-Startseite',
      heroBadge: 'Unendlicher Generator • Eindeutige Lösungen',
      heroTitle: 'Trainiere deinen Geist. Unendliche Rätsel sofort.',
      heroCopy: 'Genieße klares, schnelles Sudoku ohne Ablenkung. Jedes Spiel wird live mit geprüfter eindeutiger Lösung in Leicht, Normal oder Schwer erstellt.',
      playRandomLevel: 'Zufälliges Level spielen',
      exploreLevels: 'Level wählen',
      trustFree: '✓ 100% Kostenlos & unbegrenzt',
      trustNoSignup: '✓ Ohne Anmeldung starten',
      trustUnique: '✓ Geprüfte eindeutige Lösung',
      showcaseLive: '9×9 Vorschau',
      showcaseInfinite: 'Unendlich',
      showcaseStat1Label: 'Erstellung',
      showcaseStat1Val: '< 5 ms',
      showcaseStat2Label: 'Level',
      showcaseStat3Label: 'Themes',
      showcaseStat3Val: 'Hell / Dark / Schwarz',
      levelsAria: 'Schwierigkeitsgrade',
      chooseDifficulty: 'Wähle deinen Schwierigkeitsgrad',
      chooseDifficultySub: 'Unbegrenzte Spiele pro Level — jeder Klick erzeugt eine neue Herausforderung.',
      infiniteGames: '∞ Unendliche Spiele',
      level1: 'Level 1',
      level2: 'Level 2',
      level3: 'Level 3',
      easyClues: '40–44 Hinweise',
      normalClues: '32–36 Hinweise',
      hardClues: '25–28 Hinweise',
      easyLabel: 'Leicht',
      normalLabel: 'Normal',
      hardLabel: 'Schwer',
      easyMarketingTag: 'Ideal für den Start',
      normalMarketingTag: 'Am beliebtesten',
      hardMarketingTag: 'Meister-Challenge',
      easyDesc: 'Sanfter Einstieg mit vielen Startzahlen. Ideal für schnelle, entspannte Runden.',
      normalDesc: 'Ausgewogenes klassisches Sudoku mit gleichmäßiger Logik und angenehmem Spielfluss.',
      hardDesc: 'Wenige Hinweise und tiefes Kombinieren für alle, die eine echte Denksportaufgabe suchen.',
      bestTimeLabel: 'Bestzeit',
      startEasy: 'Leicht starten',
      startNormal: 'Normal starten',
      startHard: 'Schwer starten',
      benefitsAria: 'Vorteile des Spiels',
      benefitsTitle: 'Gebaut für volle Konzentration und Spielfluss',
      benefit1Title: 'Echte unendliche Rätsel',
      benefit1Desc: 'Echtzeit-Engine erstellt jedes Mal neue Spielfelder mit nachweislich eindeutiger Lösung.',
      benefit2Title: 'Smarte Notizen & Steuerung',
      benefit2Desc: 'Hervorhebung von Zeile, Spalte und Block, automatische Notizen, Tipps und Tastenkürzel.',
      benefit3Title: 'Hell, Dark oder Reines Schwarz',
      benefit3Desc: 'Wechsle sofort zwischen Hell, Dark oder reinem Schwarz für entspanntes Spielen bei Tag und Nacht.',
      ctaTitle: 'Bereit, deine Bestzeit zu schlagen?',
      ctaSub: 'Starte direkt ein zufälliges Level oder wähle deinen Lieblingsschwierigkeitsgrad.',
      ctaAction: 'Jetzt zufällig spielen',
      resumeAria: 'Gespeichertes Spiel fortsetzen',
      gameInProgress: 'Laufendes Spiel',
      discard: 'Verwerfen',
      resumeGame: 'Fortsetzen',
      boardAria: 'Sudoku-Spielfeld',
      homeBtn: 'Start',
      mistakesTitle: 'Gemachte Fehler',
      mistakesLabel: 'Fehler',
      timeTitle: 'Verstrichene Zeit',
      timeLabel: 'Zeit',
      pauseAria: 'Spiel pausieren',
      pauseTitle: 'Pause / Fortsetzen',
      newBoard: 'Neues Feld',
      newBoardTitle: 'Neues zufälliges Rätsel in diesem Level erstellen',
      randomLevelBtn: 'Zufälliges Level',
      randomLevelTitle: 'Zufälliges Level wählen und neues Rätsel starten',
      gridAria: '9 mal 9 Sudoku-Gitter',
      pauseHeading: 'Spiel pausiert',
      pauseSub: 'Mach eine kurze Pause. Deine Zeit läuft nicht weiter.',
      resumeBtn: 'Fortsetzen',
      controlsAria: 'Spielsteuerung',
      undoTitle: 'Rückgängig (Strg+Z / Z)',
      undoBtn: 'Zurück',
      eraseTitle: 'Feld löschen (Rücktaste)',
      eraseBtn: 'Löschen',
      notesTitle: 'Notizen umschalten (N)',
      notesBtn: 'Notizen',
      notesOn: 'AN',
      notesOff: 'AUS',
      hintTitle: 'Ausgewähltes Feld aufdecken (H)',
      hintBtn: 'Tipp',
      numpadAria: 'Zahlenfeld',
      shortcutsTitle: 'Tastenkürzel',
      shortcutPlace: 'Zahl einsetzen',
      shortcutArrowsKey: 'Pfeile',
      shortcutMove: 'Feld wechseln',
      shortcutNotes: 'Notizen umschalten',
      shortcutUndo: 'Zurück',
      shortcutHint: 'Tipp',
      footerBrand: 'Infinite Sudoku • Klassische 9×9-Logik',
      victoryTitle: 'Rätsel gelöst!',
      hintsLabel: 'Tipps',
      nextRandomPuzzle: 'Nächstes Zufallsrätsel',
      backToHome: 'Zur Startseite',
      cluesUnit: 'Hinweise',
      resumeSummaryTpl: '{level}-Rätsel • {filled}/81 ausgefüllt • {time}',
      victoryNewBestTpl: 'Neue persönliche Bestzeit für {level}!',
      victoryReady: 'Bereit für ein weiteres neu generiertes Spielfeld?',
      cellAriaTpl: 'Zeile {row} Spalte {col}',
      musicBarAria: 'Klassischer MIDI-Musikplayer',
      musicPlayAria: 'Musik abspielen oder pausieren',
      musicPlayTitle: 'MIDI abspielen / pausieren',
      musicKicker: 'Gemeinfreie Klassiker • Akustik + MP3',
      musicSelectLabel: 'Klassisches Werk',
      trackElise: 'Für Elise — Beethoven',
      trackBach: 'Präludium in C-Dur — Bach',
      trackSatie: 'Gymnopédie Nr. 1 — Satie',
      trackCanon: 'Kanon in D — Pachelbel',
      trackEliseShort: 'Für Elise',
      trackBachShort: 'Präludium in C-Dur (BWV 846)',
      trackSatieShort: 'Gymnopédie Nr. 1',
      trackCanonShort: 'Kanon in D',
      musicNextAria: 'Nächstes Werk',
      musicNextTitle: 'Nächstes Werk',
      musicTimbreLabel: 'Akustik-Klang',
      timbrePiano: 'Konzertflügel',
      timbreStrings: 'Weiche Streicher',
      timbreHarp: 'Konzertharfe',
      timbreChiptune: '8-Bit Retro',
      musicMp3Btn: '+ MP3',
      musicMp3Title: 'Leichte MP3-Datei vom Gerät laden',
      musicMp3Source: 'Lokale MP3',
      musicVolumeTitle: 'Lautstärke'
    }
  };

  function defaultStats() {
    return {
      totalSolved: 0,
      streak: 0,
      levels: {
        easy: { solved: 0, bestTime: null },
        normal: { solved: 0, bestTime: null },
        hard: { solved: 0, bestTime: null }
      }
    };
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota or private-mode errors
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (_) {
      // Ignore
    }
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  // Application State
  const state = {
    lang: 'es',
    stats: loadJSON(STORAGE_KEYS.stats, defaultStats()),
    game: null, // { difficulty, cluesCount, puzzle, solution, board, notes, hinted, selected, notesMode, mistakes, hintsUsed, elapsed, paused, completed, history }
    timerId: null
  };

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.es;
    let str = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  }

  function getLevelLabel(difficulty) {
    if (difficulty === 'easy') return t('easyLabel');
    if (difficulty === 'normal') return t('normalLabel');
    if (difficulty === 'hard') return t('hardLabel');
    return difficulty;
  }

  // DOM References
  const el = {
    homeView: document.getElementById('homeView'),
    gameView: document.getElementById('gameView'),
    brandBtn: document.getElementById('brandBtn'),
    totalSolvedCount: document.getElementById('totalSolvedCount'),
    streakCount: document.getElementById('streakCount'),
    langSwitcher: document.getElementById('langSwitcher'),
    themeSwitcher: document.getElementById('themeSwitcher'),

    musicPlayBtn: document.getElementById('musicPlayBtn'),
    musicPlayIcon: document.getElementById('musicPlayIcon'),
    musicTrackTitle: document.getElementById('musicTrackTitle'),
    musicTrackComposer: document.getElementById('musicTrackComposer'),
    musicTrackSelect: document.getElementById('musicTrackSelect'),
    musicNextBtn: document.getElementById('musicNextBtn'),
    musicTimbreSelect: document.getElementById('musicTimbreSelect'),
    musicMp3Btn: document.getElementById('musicMp3Btn'),
    musicMp3Input: document.getElementById('musicMp3Input'),
    musicVolumeSlider: document.getElementById('musicVolumeSlider'),

    randomLevelBtn: document.getElementById('randomLevelBtn'),
    ctaRandomBtn: document.getElementById('ctaRandomBtn'),
    resumeBanner: document.getElementById('resumeBanner'),
    resumeSummary: document.getElementById('resumeSummary'),
    discardSavedBtn: document.getElementById('discardSavedBtn'),
    resumeGameBtn: document.getElementById('resumeGameBtn'),

    backHomeBtn: document.getElementById('backHomeBtn'),
    gameLevelBadge: document.getElementById('gameLevelBadge'),
    puzzleCluesBadge: document.getElementById('puzzleCluesBadge'),
    mistakesDisplay: document.getElementById('mistakesDisplay'),
    timerDisplay: document.getElementById('timerDisplay'),
    pauseBtn: document.getElementById('pauseBtn'),
    pauseIcon: document.getElementById('pauseIcon'),
    pauseOverlay: document.getElementById('pauseOverlay'),
    resumeOverlayBtn: document.getElementById('resumeOverlayBtn'),
    newSameLevelBtn: document.getElementById('newSameLevelBtn'),
    newRandomAnyBtn: document.getElementById('newRandomAnyBtn'),

    sudokuBoard: document.getElementById('sudokuBoard'),
    undoBtn: document.getElementById('undoBtn'),
    eraseBtn: document.getElementById('eraseBtn'),
    notesBtn: document.getElementById('notesBtn'),
    notesStateBadge: document.getElementById('notesStateBadge'),
    hintBtn: document.getElementById('hintBtn'),

    victoryModal: document.getElementById('victoryModal'),
    victoryLevelPill: document.getElementById('victoryLevelPill'),
    victoryMessage: document.getElementById('victoryMessage'),
    winTime: document.getElementById('winTime'),
    winMistakes: document.getElementById('winMistakes'),
    winHints: document.getElementById('winHints'),
    nextSameBtn: document.getElementById('nextSameBtn'),
    nextRandomLevelBtn: document.getElementById('nextRandomLevelBtn'),
    winHomeBtn: document.getElementById('winHomeBtn')
  };

  // Ensure stats structure is complete even if partially stored
  if (!state.stats || !state.stats.levels) {
    state.stats = defaultStats();
  }
  LEVEL_KEYS.forEach(function (k) {
    if (!state.stats.levels[k]) {
      state.stats.levels[k] = { solved: 0, bestTime: null };
    }
  });

  /* ---------------- Theme (Light / Dark / Black) ---------------- */
  const SUPPORTED_THEMES = ['light', 'dark', 'black'];

  function applyTheme(theme) {
    const nextTheme = SUPPORTED_THEMES.indexOf(theme) !== -1 ? theme : 'light';
    document.documentElement.setAttribute('data-theme', nextTheme);
    if (el.themeSwitcher) {
      el.themeSwitcher.querySelectorAll('.theme-btn').forEach(function (btn) {
        const active = btn.getAttribute('data-theme-choice') === nextTheme;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    saveJSON(STORAGE_KEYS.theme, nextTheme);
  }

  function initTheme() {
    const saved = loadJSON(STORAGE_KEYS.theme, null);
    if (SUPPORTED_THEMES.indexOf(saved) !== -1) {
      applyTheme(saved);
      return;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  /* ---------------- Language (ES / EN / DE) ---------------- */
  function applyLanguage(lang) {
    const nextLang = SUPPORTED_LANGS.indexOf(lang) !== -1 ? lang : 'es';
    state.lang = nextLang;
    document.documentElement.setAttribute('lang', nextLang);
    document.title = t('pageTitle');
    saveJSON(STORAGE_KEYS.lang, nextLang);

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (node) {
      node.setAttribute('title', t(node.getAttribute('data-i18n-title')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
    });

    if (el.langSwitcher) {
      el.langSwitcher.querySelectorAll('.lang-btn').forEach(function (btn) {
        const active = btn.getAttribute('data-lang') === nextLang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    cellElements.forEach(function (cell, idx) {
      const r = Math.floor(idx / 9) + 1;
      const c = (idx % 9) + 1;
      cell.setAttribute('aria-label', t('cellAriaTpl', { row: r, col: c }));
    });

    renderResumeBanner();
    if (window.MidiMusicPlayer) {
      renderMusicState(window.MidiMusicPlayer.getState());
    }
    if (state.game) {
      renderAllGameUI();
    }
  }

  /* ---------------- Classical MIDI Music Bar ---------------- */
  function renderMusicState(musicState) {
    if (!musicState || !el.musicPlayBtn) return;

    el.musicPlayBtn.classList.toggle('is-playing', musicState.isPlaying);
    el.musicPlayBtn.setAttribute('aria-pressed', String(musicState.isPlaying));
    el.musicPlayIcon.innerHTML = musicState.isPlaying ? '&#10074;&#10074;' : '&#9654;';

    const isMp3 = musicState.mode === 'mp3' && Boolean(musicState.mp3Name);

    if (isMp3) {
      el.musicTrackTitle.textContent = musicState.mp3Name;
      el.musicTrackComposer.textContent = t('musicMp3Source');
    } else if (musicState.track) {
      const shortKey = musicState.track.titleKey + 'Short';
      el.musicTrackTitle.textContent = t(shortKey);
      el.musicTrackComposer.textContent = musicState.track.composer;
    }

    if (el.musicTrackSelect) {
      el.musicTrackSelect.value = String(musicState.trackIndex);
    }
    if (el.musicTimbreSelect) {
      el.musicTimbreSelect.value = musicState.timbre;
      el.musicTimbreSelect.disabled = isMp3;
    }
    if (el.musicMp3Btn) {
      el.musicMp3Btn.classList.toggle('is-active', isMp3);
    }
    if (el.musicVolumeSlider) {
      el.musicVolumeSlider.value = String(musicState.volume);
    }
  }

  function initMusic() {
    if (!window.MidiMusicPlayer || !el.musicPlayBtn) return;

    window.MidiMusicPlayer.subscribe(renderMusicState);

    el.musicPlayBtn.addEventListener('click', function () {
      window.MidiMusicPlayer.togglePlay();
    });
    el.musicNextBtn.addEventListener('click', function () {
      window.MidiMusicPlayer.nextTrack();
    });
    el.musicTrackSelect.addEventListener('change', function () {
      window.MidiMusicPlayer.selectTrack(parseInt(el.musicTrackSelect.value, 10), false);
    });
    el.musicTimbreSelect.addEventListener('change', function () {
      window.MidiMusicPlayer.setTimbre(el.musicTimbreSelect.value);
    });
    if (el.musicMp3Btn && el.musicMp3Input) {
      el.musicMp3Btn.addEventListener('click', function () {
        el.musicMp3Input.click();
      });
      el.musicMp3Input.addEventListener('change', function () {
        const file = el.musicMp3Input.files && el.musicMp3Input.files[0];
        if (file) {
          window.MidiMusicPlayer.loadLocalMp3(file);
        }
        el.musicMp3Input.value = '';
      });
    }
    el.musicVolumeSlider.addEventListener('input', function () {
      window.MidiMusicPlayer.setVolume(parseFloat(el.musicVolumeSlider.value));
    });
  }

  function initLanguage() {
    const saved = loadJSON(STORAGE_KEYS.lang, null);
    if (SUPPORTED_LANGS.indexOf(saved) !== -1) {
      applyLanguage(saved);
      return;
    }
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    applyLanguage(SUPPORTED_LANGS.indexOf(nav) !== -1 ? nav : 'es');
  }

  /* ---------------- Home View & Stats ---------------- */
  function renderStats() {
    el.totalSolvedCount.textContent = String(state.stats.totalSolved || 0);
    el.streakCount.textContent = String(state.stats.streak || 0);

    LEVEL_KEYS.forEach(function (level) {
      const info = state.stats.levels[level];
      const solvedEl = document.getElementById(level + 'Solved');
      const bestEl = document.getElementById(level + 'Best');
      if (solvedEl) solvedEl.textContent = String(info.solved || 0);
      if (bestEl) {
        bestEl.textContent = info.bestTime !== null ? formatTime(info.bestTime) : '--:--';
      }
    });
  }

  function renderResumeBanner() {
    const saved = loadJSON(STORAGE_KEYS.savedGame, null);
    if (!saved || !saved.board || saved.completed) {
      el.resumeBanner.classList.add('hidden');
      return;
    }
    const label = getLevelLabel(saved.difficulty || 'normal');
    const filledCount = saved.board.filter(Boolean).length;
    el.resumeSummary.textContent = t('resumeSummaryTpl', {
      level: label,
      filled: filledCount,
      time: formatTime(saved.elapsed || 0)
    });
    el.resumeBanner.classList.remove('hidden');
  }

  function showHome() {
    stopTimer();
    persistActiveGame();
    el.victoryModal.classList.add('hidden');
    el.gameView.classList.add('hidden');
    el.homeView.classList.remove('hidden');
    renderStats();
    renderResumeBanner();
  }

  function showGame() {
    el.homeView.classList.add('hidden');
    el.gameView.classList.remove('hidden');
  }

  /* ---------------- Game Lifecycle ---------------- */
  function createNotesGrid() {
    return Array.from({ length: 81 }, function () {
      return [];
    });
  }

  function startNewGame(levelChoice) {
    const picked =
      levelChoice === 'random'
        ? LEVEL_KEYS[Math.floor(Math.random() * LEVEL_KEYS.length)]
        : levelChoice;

    const generated = window.SudokuEngine.generatePuzzle(picked);

    state.game = {
      difficulty: generated.difficulty,
      cluesCount: generated.cluesCount,
      puzzle: generated.puzzle,
      solution: generated.solution,
      board: generated.puzzle.slice(),
      notes: createNotesGrid(),
      hinted: new Array(81).fill(false),
      selected: generated.puzzle.indexOf(0),
      notesMode: false,
      mistakes: 0,
      hintsUsed: 0,
      elapsed: 0,
      paused: false,
      completed: false,
      history: []
    };

    el.victoryModal.classList.add('hidden');
    showGame();
    renderAllGameUI();
    startTimer();
    persistActiveGame();
  }

  function resumeSavedGame() {
    const saved = loadJSON(STORAGE_KEYS.savedGame, null);
    if (!saved || !saved.board) return;
    state.game = {
      difficulty: saved.difficulty || 'normal',
      cluesCount: saved.cluesCount || saved.puzzle.filter(Boolean).length,
      puzzle: saved.puzzle,
      solution: saved.solution,
      board: saved.board,
      notes: Array.isArray(saved.notes) ? saved.notes : createNotesGrid(),
      hinted: Array.isArray(saved.hinted) ? saved.hinted : new Array(81).fill(false),
      selected: typeof saved.selected === 'number' ? saved.selected : 0,
      notesMode: Boolean(saved.notesMode),
      mistakes: saved.mistakes || 0,
      hintsUsed: saved.hintsUsed || 0,
      elapsed: saved.elapsed || 0,
      paused: false,
      completed: Boolean(saved.completed),
      history: []
    };

    el.victoryModal.classList.add('hidden');
    showGame();
    renderAllGameUI();
    startTimer();
  }

  function persistActiveGame() {
    if (!state.game) return;
    if (state.game.completed) {
      removeStorage(STORAGE_KEYS.savedGame);
      return;
    }
    saveJSON(STORAGE_KEYS.savedGame, {
      difficulty: state.game.difficulty,
      cluesCount: state.game.cluesCount,
      puzzle: state.game.puzzle,
      solution: state.game.solution,
      board: state.game.board,
      notes: state.game.notes,
      hinted: state.game.hinted,
      selected: state.game.selected,
      notesMode: state.game.notesMode,
      mistakes: state.game.mistakes,
      hintsUsed: state.game.hintsUsed,
      elapsed: state.game.elapsed,
      completed: state.game.completed
    });
  }

  /* ---------------- Timer & Pause ---------------- */
  function startTimer() {
    stopTimer();
    state.timerId = window.setInterval(function () {
      if (!state.game || state.game.paused || state.game.completed) return;
      state.game.elapsed += 1;
      el.timerDisplay.textContent = formatTime(state.game.elapsed);
      if (state.game.elapsed % 5 === 0) {
        persistActiveGame();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function setPaused(paused) {
    if (!state.game || state.game.completed) return;
    state.game.paused = paused;
    el.pauseOverlay.classList.toggle('hidden', !paused);
    el.pauseOverlay.setAttribute('aria-hidden', String(!paused));
    el.pauseIcon.innerHTML = paused ? '&#9654;' : '&#10074;&#10074;';
  }

  /* ---------------- Board Construction & Rendering ---------------- */
  const cellElements = [];

  function buildBoardDOM() {
    el.sudokuBoard.innerHTML = '';
    cellElements.length = 0;

    for (let i = 0; i < 81; i++) {
      const r = Math.floor(i / 9);
      const c = i % 9;
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell';
      cell.dataset.index = String(i);
      cell.dataset.row = String(r);
      cell.dataset.col = String(c);
      cell.setAttribute('role', 'gridcell');
      cell.setAttribute('aria-label', t('cellAriaTpl', { row: r + 1, col: c + 1 }));

      cell.addEventListener('click', function () {
        if (!state.game || state.game.paused || state.game.completed) return;
        state.game.selected = i;
        renderBoard();
      });

      el.sudokuBoard.appendChild(cell);
      cellElements.push(cell);
    }
  }

  function renderDifficultyBadge(badgeEl, difficulty) {
    badgeEl.textContent = getLevelLabel(difficulty);
    badgeEl.classList.remove('is-easy', 'is-normal', 'is-hard');
    badgeEl.classList.add('is-' + difficulty);
  }

  function renderAllGameUI() {
    const g = state.game;
    if (!g) return;

    renderDifficultyBadge(el.gameLevelBadge, g.difficulty);
    el.puzzleCluesBadge.textContent = g.cluesCount + ' ' + t('cluesUnit');
    el.mistakesDisplay.textContent = String(g.mistakes);
    el.timerDisplay.textContent = formatTime(g.elapsed);
    setPaused(g.paused);
    renderNotesToggle();
    renderBoard();
    renderNumpadCounts();
    if (g.completed) {
      renderDifficultyBadge(el.victoryLevelPill, g.difficulty);
      el.victoryMessage.textContent = g.isNewBest
        ? t('victoryNewBestTpl', { level: getLevelLabel(g.difficulty) })
        : t('victoryReady');
    }
  }

  function renderNotesToggle() {
    if (!state.game) return;
    const active = state.game.notesMode;
    el.notesBtn.classList.toggle('is-active', active);
    el.notesBtn.setAttribute('aria-pressed', String(active));
    el.notesStateBadge.textContent = active ? t('notesOn') : t('notesOff');
  }

  function renderBoard() {
    const g = state.game;
    if (!g) return;

    const sel = g.selected;
    const selRow = sel >= 0 ? Math.floor(sel / 9) : -1;
    const selCol = sel >= 0 ? sel % 9 : -1;
    const selBoxR = sel >= 0 ? Math.floor(selRow / 3) : -1;
    const selBoxC = sel >= 0 ? Math.floor(selCol / 3) : -1;
    const selVal = sel >= 0 ? g.board[sel] : 0;

    const conflicts = window.SudokuEngine.findConflicts(g.board);

    for (let i = 0; i < 81; i++) {
      const cell = cellElements[i];
      const r = Math.floor(i / 9);
      const c = i % 9;
      const val = g.board[i];
      const isGiven = g.puzzle[i] !== 0;
      const isSelected = i === sel;
      const isPeer =
        sel >= 0 &&
        !isSelected &&
        (r === selRow ||
          c === selCol ||
          (Math.floor(r / 3) === selBoxR && Math.floor(c / 3) === selBoxC));
      const isSameNum = selVal !== 0 && val === selVal && !isSelected;
      const isConflict = conflicts.has(i);
      const isWrong = val !== 0 && !isGiven && val !== g.solution[i];
      const isError = !isGiven && (isConflict || isWrong);

      cell.classList.toggle('is-given', isGiven);
      cell.classList.toggle('is-selected', isSelected);
      cell.classList.toggle('is-peer', isPeer && !isSameNum);
      cell.classList.toggle('is-same-number', isSameNum);
      cell.classList.toggle('is-error', isError);
      cell.classList.toggle('is-hinted', Boolean(g.hinted[i]));

      if (val !== 0) {
        cell.textContent = String(val);
      } else {
        const notes = g.notes[i];
        if (notes && notes.length > 0) {
          let html = '<span class="cell-notes">';
          for (let d = 1; d <= 9; d++) {
            html +=
              '<span class="cell-note-digit">' +
              (notes.indexOf(d) !== -1 ? d : '') +
              '</span>';
          }
          html += '</span>';
          cell.innerHTML = html;
        } else {
          cell.textContent = '';
        }
      }
    }
  }

  function renderNumpadCounts() {
    const g = state.game;
    if (!g) return;
    const counts = new Array(10).fill(0);
    for (let i = 0; i < 81; i++) {
      const v = g.board[i];
      if (v >= 1 && v <= 9) counts[v]++;
    }
    for (let d = 1; d <= 9; d++) {
      const rem = Math.max(0, 9 - counts[d]);
      const remEl = document.getElementById('rem-' + d);
      const btn = document.querySelector('.num-btn[data-num="' + d + '"]');
      if (remEl) remEl.textContent = String(rem);
      if (btn) btn.classList.toggle('is-complete', rem === 0);
    }
  }

  /* ---------------- Gameplay Actions ---------------- */
  function snapshotForUndo() {
    const g = state.game;
    g.history.push({
      board: g.board.slice(),
      notes: g.notes.map(function (arr) {
        return arr.slice();
      })
    });
    if (g.history.length > 120) {
      g.history.shift();
    }
  }

  function clearPeerNotes(index, digit) {
    const g = state.game;
    const row = Math.floor(index / 9);
    const col = index % 9;
    const br = Math.floor(row / 3) * 3;
    const bc = Math.floor(col / 3) * 3;

    for (let i = 0; i < 9; i++) {
      removeNote(row * 9 + i, digit);
      removeNote(i * 9 + col, digit);
    }
    for (let dr = 0; dr < 3; dr++) {
      for (let dc = 0; dc < 3; dc++) {
        removeNote((br + dr) * 9 + (bc + dc), digit);
      }
    }

    function removeNote(cellIdx, val) {
      const list = g.notes[cellIdx];
      const pos = list.indexOf(val);
      if (pos !== -1) list.splice(pos, 1);
    }
  }

  function enterDigit(digit) {
    const g = state.game;
    if (!g || g.paused || g.completed) return;
    const idx = g.selected;
    if (idx < 0 || idx >= 81) return;
    if (g.puzzle[idx] !== 0) return; // Given clue is immutable

    if (g.notesMode) {
      if (g.board[idx] !== 0) return;
      snapshotForUndo();
      const notes = g.notes[idx];
      const pos = notes.indexOf(digit);
      if (pos !== -1) {
        notes.splice(pos, 1);
      } else {
        notes.push(digit);
        notes.sort(function (a, b) {
          return a - b;
        });
      }
      renderBoard();
      persistActiveGame();
      return;
    }

    // Normal value placement
    if (g.board[idx] === digit) {
      eraseSelected();
      return;
    }

    snapshotForUndo();
    g.board[idx] = digit;
    g.notes[idx] = [];

    if (digit !== g.solution[idx]) {
      g.mistakes += 1;
      el.mistakesDisplay.textContent = String(g.mistakes);
    } else {
      clearPeerNotes(idx, digit);
    }

    renderBoard();
    renderNumpadCounts();
    persistActiveGame();
    checkVictory();
  }

  function eraseSelected() {
    const g = state.game;
    if (!g || g.paused || g.completed) return;
    const idx = g.selected;
    if (idx < 0 || g.puzzle[idx] !== 0) return;
    if (g.board[idx] === 0 && g.notes[idx].length === 0) return;

    snapshotForUndo();
    g.board[idx] = 0;
    g.notes[idx] = [];
    g.hinted[idx] = false;
    renderBoard();
    renderNumpadCounts();
    persistActiveGame();
  }

  function undoMove() {
    const g = state.game;
    if (!g || g.paused || g.completed || g.history.length === 0) return;
    const prev = g.history.pop();
    g.board = prev.board;
    g.notes = prev.notes;
    renderBoard();
    renderNumpadCounts();
    persistActiveGame();
  }

  function giveHint() {
    const g = state.game;
    if (!g || g.paused || g.completed) return;

    // Prefer selected cell if it is empty or wrong; otherwise pick first empty/wrong cell
    let target = g.selected;
    if (
      target < 0 ||
      g.puzzle[target] !== 0 ||
      g.board[target] === g.solution[target]
    ) {
      target = -1;
      for (let i = 0; i < 81; i++) {
        if (g.board[i] !== g.solution[i]) {
          target = i;
          break;
        }
      }
    }

    if (target === -1) return;

    snapshotForUndo();
    const answer = g.solution[target];
    g.board[target] = answer;
    g.notes[target] = [];
    g.hinted[target] = true;
    g.selected = target;
    g.hintsUsed += 1;
    clearPeerNotes(target, answer);

    renderBoard();
    renderNumpadCounts();
    persistActiveGame();
    checkVictory();
  }

  function checkVictory() {
    const g = state.game;
    if (!g || g.completed) return;

    for (let i = 0; i < 81; i++) {
      if (g.board[i] !== g.solution[i]) return;
    }

    g.completed = true;
    stopTimer();
    removeStorage(STORAGE_KEYS.savedGame);

    // Update stats
    state.stats.totalSolved += 1;
    state.stats.streak += 1;
    const lvl = state.stats.levels[g.difficulty];
    lvl.solved += 1;
    const isNewBest = lvl.bestTime === null || g.elapsed < lvl.bestTime;
    if (isNewBest) {
      lvl.bestTime = g.elapsed;
    }
    g.isNewBest = isNewBest;
    saveJSON(STORAGE_KEYS.stats, state.stats);
    renderStats();

    // Populate Victory Modal
    renderDifficultyBadge(el.victoryLevelPill, g.difficulty);
    el.winTime.textContent = formatTime(g.elapsed);
    el.winMistakes.textContent = String(g.mistakes);
    el.winHints.textContent = String(g.hintsUsed);
    el.victoryMessage.textContent = isNewBest
      ? t('victoryNewBestTpl', { level: getLevelLabel(g.difficulty) })
      : t('victoryReady');

    el.victoryModal.classList.remove('hidden');
  }

  function moveSelection(dr, dc) {
    const g = state.game;
    if (!g || g.paused || g.completed) return;
    const cur = g.selected >= 0 ? g.selected : 0;
    const r = (Math.floor(cur / 9) + dr + 9) % 9;
    const c = ((cur % 9) + dc + 9) % 9;
    g.selected = r * 9 + c;
    renderBoard();
  }

  /* ---------------- Event Listeners ---------------- */
  function bindEvents() {
    if (el.langSwitcher) {
      el.langSwitcher.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyLanguage(btn.getAttribute('data-lang'));
        });
      });
    }

    if (el.themeSwitcher) {
      el.themeSwitcher.querySelectorAll('.theme-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyTheme(btn.getAttribute('data-theme-choice'));
        });
      });
    }

    el.brandBtn.addEventListener('click', showHome);
    el.backHomeBtn.addEventListener('click', showHome);

    // 3 Level buttons on Home Page
    document.querySelectorAll('[data-start-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startNewGame(btn.getAttribute('data-start-level'));
      });
    });

    // Random Level buttons on Home Page
    el.randomLevelBtn.addEventListener('click', function () {
      startNewGame('random');
    });
    if (el.ctaRandomBtn) {
      el.ctaRandomBtn.addEventListener('click', function () {
        startNewGame('random');
      });
    }

    // Resume / Discard saved game
    el.resumeGameBtn.addEventListener('click', resumeSavedGame);
    el.discardSavedBtn.addEventListener('click', function () {
      removeStorage(STORAGE_KEYS.savedGame);
      renderResumeBanner();
    });

    // Game Toolbar
    el.pauseBtn.addEventListener('click', function () {
      if (!state.game) return;
      setPaused(!state.game.paused);
    });
    el.resumeOverlayBtn.addEventListener('click', function () {
      setPaused(false);
    });
    el.newSameLevelBtn.addEventListener('click', function () {
      if (!state.game) return;
      startNewGame(state.game.difficulty);
    });
    el.newRandomAnyBtn.addEventListener('click', function () {
      startNewGame('random');
    });

    // Controls Panel
    el.undoBtn.addEventListener('click', undoMove);
    el.eraseBtn.addEventListener('click', eraseSelected);
    el.notesBtn.addEventListener('click', function () {
      if (!state.game || state.game.paused || state.game.completed) return;
      state.game.notesMode = !state.game.notesMode;
      renderNotesToggle();
      persistActiveGame();
    });
    el.hintBtn.addEventListener('click', giveHint);

    document.querySelectorAll('.num-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const num = parseInt(btn.getAttribute('data-num'), 10);
        if (num >= 1 && num <= 9) enterDigit(num);
      });
    });

    // Victory Modal Actions
    el.nextSameBtn.addEventListener('click', function () {
      const level = state.game ? state.game.difficulty : 'normal';
      startNewGame(level);
    });
    el.nextRandomLevelBtn.addEventListener('click', function () {
      startNewGame('random');
    });
    el.winHomeBtn.addEventListener('click', showHome);

    // Keyboard Support
    document.addEventListener('keydown', function (e) {
      if (el.gameView.classList.contains('hidden')) return;
      if (!state.game || state.game.completed) return;

      if (e.key === 'Escape' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault();
        setPaused(!state.game.paused);
        return;
      }

      if (state.game.paused) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        undoMove();
        return;
      }

      if (e.key >= '1' && e.key <= '9') {
        enterDigit(parseInt(e.key, 10));
        return;
      }

      switch (e.key) {
        case 'Backspace':
        case 'Delete':
        case '0':
          e.preventDefault();
          eraseSelected();
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          moveSelection(-1, 0);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          moveSelection(1, 0);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          moveSelection(0, -1);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          moveSelection(0, 1);
          break;
        case 'n':
        case 'N':
          state.game.notesMode = !state.game.notesMode;
          renderNotesToggle();
          persistActiveGame();
          break;
        case 'z':
        case 'Z':
          undoMove();
          break;
        case 'h':
        case 'H':
          giveHint();
          break;
      }
    });
  }

  /* ---------------- Bootstrap ---------------- */
  function init() {
    initTheme();
    buildBoardDOM();
    initLanguage();
    initMusic();
    bindEvents();
    renderStats();
    renderResumeBanner();
  }

  init();
})();
