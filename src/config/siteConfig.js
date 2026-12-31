/**
 * Central configuration file for PRABISHA — New Year 2027 Experience.
 * Edit any name, date, message, wish, or music track here.
 */

// To use a custom MP3 file instead of the built-in cinematic synthesizer:
// 1. Put your file in src/assets/music/your-track.mp3
// 2. Uncomment the import below and assign it to audio.customTrackUrl
// import customTrack from '../assets/music/romantic-theme.mp3';

export const siteConfig = {
  brand: {
    siteTitle: 'A Special Surprise for PRABISHA',
    recipientName: 'PRABISHA',
    recipientDisplay: 'PRABISHA ❤️',
    creatorName: 'SUBANESH',
    signature: 'With Love, SUBANESH',
    year: '2027',
    monogram: 'P · 27',
    // Uses visitor's local midnight on January 1, 2027
    targetDateISO: '2027-01-01T00:00:00',
  },

  audio: {
    trackTitle: 'Midnight Champagne Nocturne',
    trackArtist: 'Cinematic Ambient Instrumental',
    defaultVolume: 0.42,
    // Set to your imported MP3 URL (e.g. customTrack) to override the built-in synthesizer
    customTrackUrl: null,
  },

  chapters: [
    { path: '/', label: 'Invitation', numeral: 'I', shortTitle: 'Secret Invitation' },
    { path: '/countdown', label: 'Countdown', numeral: 'II', shortTitle: 'Midnight Hour' },
    { path: '/celebration', label: 'Celebration', numeral: 'III', shortTitle: 'Grand Celebration' },
    { path: '/message', label: 'Letter', numeral: 'IV', shortTitle: 'A Little Message' },
    { path: '/special', label: 'Special', numeral: 'V', shortTitle: 'What Makes You Special' },
    { path: '/wishes', label: 'Wishes', numeral: 'VI', shortTitle: '2027 Wishes' },
    { path: '/promise', label: 'Promise', numeral: 'VII', shortTitle: 'A Quiet Promise' },
    { path: '/finale', label: 'Finale', numeral: 'VIII', shortTitle: 'The Grand Finale' },
  ],

  welcome: {
    eyebrow: 'Chapter I · A Private Invitation',
    prelude: 'Something Special Is Waiting For You...',
    greeting: 'Hey PRABISHA ❤️',
    subtitle: 'Indha New Year-ku unakkaga oru small surprise ready panniruken...',
    hint: 'Tap the ribbon or press the button below to begin with music',
    cta: 'UNWRAP YOUR SURPRISE ✨',
  },

  countdown: {
    eyebrow: 'Chapter II · The Midnight Hour',
    prelude: 'Every New Beginning Has A Beautiful Moment...',
    waitingNote: 'Counting down every heartbeat to the very first second of 2027.',
    previewButton: 'Preview 2027 Celebration',
    backToLiveButton: 'Return to Live Countdown',
    celebrationYear: '2027',
    celebrationHeading: 'HAPPY NEW YEAR',
    celebrationName: 'PRABISHA ❤️',
    celebrationNote: 'A brand new chapter begins — radiant, graceful, and entirely yours.',
    nextCta: 'Enter The Celebration',
  },

  celebration: {
    eyebrow: 'Chapter III · Midnight Sky',
    heading: '✨ HAPPY NEW YEAR 2027 ✨',
    subtitle:
      'Indha pudhu varusham un life-la neraya happiness, success and beautiful moments kondu varanum!',
    dedication: 'Dedicated to PRABISHA ❤️',
    launchBurstLabel: 'Launch Another Burst',
    nextCta: 'Read A Little Message',
    highlights: [
      { value: '365', label: 'New Mornings' },
      { value: '12', label: 'Fresh Chapters' },
      { value: '∞', label: 'Endless Smiles' },
    ],
  },

  message: {
    eyebrow: 'Chapter IV · Sealed In Gold',
    heading: 'A Little Message For You',
    envelopePrompt: 'Tap the golden seal to open your letter',
    envelopeLabel: 'For PRABISHA',
    replayTyping: 'Replay Letter',
    skipTyping: 'Show Full Letter',
    nextCta: 'Things That Make You Special',
    salutation: 'Dearest PRABISHA',
    letterText: `Hey PRABISHA... ❤️

Indha New Year special-ah irukanum nu unakkaga indha small surprise create panniruken.

Un smile eppovum ippadiye irukanum.

Un life-la nee aasai padra ella vishayamum nadakkanum.

Every day unakku oru new happiness kidaikkanum.

Sometimes small moments dhaan namma life-la beautiful memories ah maarum.

Indha 2027 unakku unforgettable year ah irukanum.

Always keep smiling, PRABISHA! ❤️`,
    signOff: 'With Love, SUBANESH',
  },

  specialThings: {
    eyebrow: 'Chapter V · Five Reflections',
    heading: 'Things That Make You Special',
    subtitle: 'Simple, genuine truths that make every moment around you brighter.',
    nextCta: 'See My 2027 Wishes',
    cards: [
      {
        id: 'smile',
        number: '01',
        icon: 'Heart',
        title: 'Your Smile ❤️',
        description: 'Un smile eppovum ippadiye irukanum. Adhu romba special.',
        accent: 'champagne',
      },
      {
        id: 'kind-heart',
        number: '02',
        icon: 'Sparkles',
        title: 'Your Kind Heart ✨',
        description: 'Un caring nature and kindness always special.',
        accent: 'rosegold',
      },
      {
        id: 'happiness',
        number: '03',
        icon: 'Flower2',
        title: 'Your Happiness 🌸',
        description: 'Nee happy ah irukkuradhu dhaan romba important.',
        accent: 'blush',
      },
      {
        id: 'dreams',
        number: '04',
        icon: 'Star',
        title: 'Your Dreams 🌟',
        description: 'Un dreams ellame one by one achieve pannanum.',
        accent: 'champagne',
      },
      {
        id: 'simply-you',
        number: '05',
        icon: 'Gem',
        title: 'Simply You 💗',
        description: 'Nee nee-ah irukkuradhe beautiful.',
        accent: 'rosegold',
      },
    ],
  },

  wishes: {
    eyebrow: 'Chapter VI · Golden Gallery',
    heading: 'My 2027 Wishes For You',
    subtitle: 'Six heartfelt wishes carried into every season of your new year.',
    nextCta: 'Read A Special Promise',
    items: [
      {
        id: 'happiness',
        number: '01',
        icon: 'Sun',
        title: 'HAPPINESS',
        text: 'Un life full-ah happiness irukanum.',
      },
      {
        id: 'success',
        number: '02',
        icon: 'Crown',
        title: 'SUCCESS',
        text: 'Nee try panra ella vishayathulayum success kidaikkanum.',
      },
      {
        id: 'health',
        number: '03',
        icon: 'ShieldCheck',
        title: 'HEALTH',
        text: 'Eppovum healthy-ah and peaceful-ah irukanum.',
      },
      {
        id: 'dreams',
        number: '04',
        icon: 'Sparkles',
        title: 'DREAMS',
        text: 'Un dreams ellame nijam aaganum.',
      },
      {
        id: 'moments',
        number: '05',
        icon: 'Camera',
        title: 'BEAUTIFUL MOMENTS',
        text: '2027 unakku neraya beautiful memories tharanum.',
      },
      {
        id: 'smiles',
        number: '06',
        icon: 'Smile',
        title: 'ENDLESS SMILES',
        text: 'Un smile eppovum fade aagama irukanum.',
      },
    ],
  },

  promise: {
    eyebrow: 'Chapter VII · Sincerely Yours',
    heading: 'A New Year. A New Beginning.',
    paragraphs: [
      'Indha varusham namma life-la enna changes vandhaalum, unakku nalla vishayangal mattum nadakkanum nu sincerely wish panren.',
      'Un happiness-um dreams-um eppovum important.',
      'Keep shining, keep growing and never stop smiling, PRABISHA.',
    ],
    footerTag: 'Always wishing the very best for you · 2027',
    nextCta: 'The Grand Finale',
  },

  finale: {
    eyebrow: 'Chapter VIII · The Grand Finale',
    prelude: 'ONE LAST THING...',
    name: 'PRABISHA ❤️',
    line: 'May your 2027 be as beautiful as your smile.',
    triad: ['Stay Happy.', 'Stay Blessed.', 'Keep Smiling Always.'],
    grandHeading: 'HAPPY NEW YEAR 2027',
    signatureTop: 'With Love,',
    signatureName: 'SUBANESH ❤️',
    replayCta: 'EXPERIENCE AGAIN ✨',
    skipRevealCta: 'Reveal Full Finale',
  },
};
