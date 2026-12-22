export const messages = {
  "open": [
    "Na, Brudi.",
    "Moin. Gehirn an?",
    "Sheesh, da bist du ja.",
    "Moin. Nicht komplett lost?",
    "Vallah, heute wird gelernt.",
    "Ich hab ne neue Tasse.",
    "Na, du Gamechanger."
  ],
  "learn": [
    "Brudi, wir ziehen das jetzt durch.",
    "Rein in die Gehirngymnastik.",
    "Kurz schlau werden, dann wieder chillen.",
    "Gehirn auf Betriebstemperatur bringen.",
    "Rein da. Siuuu!",
    "Heute mal nicht lost sein.",
    "Lernen ist schon bisschen cringe. Egal.",
    "Vallah, wir machen das jetzt.",
    "Gehirn aktivieren. Kein Crashout."
  ],
  "known": [
    "Taff. Einfach taff.",
    "Wild.",
    "Stabil, Diggi.",
    "Bro hat einfach Wissen.",
    "Sheeeesh.",
    "Siuuu!",
    "Das crazy.",
    "Ehrenlos gut.",
    "Bro ist ein Gamechanger.",
    "Taff, Diggi.",
    "Wild einfach."
  ],
  "unknown": [
    "Uff. Egal, nochmal.",
    "Gehirn kurz im Flugmodus.",
    "Passiert den besten Katzen.",
    "Kurzer Ladebildschirm im Kopf.",
    "Nein Pascal, ich denke nicht.",
    "Uff. Die Karte ist Ragebait.",
    "Ehrenlose Frage.",
    "Kurz lost. Weiter geht’s.",
    "Kein Crashout. Nochmal.",
    "Das war ein ehrenloser Plot Twist."
  ],
  "complete": [
    "Stabil, Brudi.",
    "Gehirn im Endgegner-Modus.",
    "Bildungsauftrag erfüllt.",
    "Das war schon ziemlich slay.",
    "Ich würde applaudieren, aber ich habe Pfoten.",
    "Siuuu! Feierabend.",
    "Das war ehrenlos stabil.",
    "Sheesh. Einfach durchgezogen.",
    "Vallah, jetzt wird gechillt.",
    "Gehirn nicht mehr ganz so lost."
  ],
  "tap": [
    "Miau, Diggi.",
    "Finger weg vom Premium-Fell.",
    "Ja, ich bin süß. Weiter im Text.",
    "Boop.",
    "Nein Pascal, ich denke nicht.",
    "Ich hab ne neue Tasse.",
    "Das ist Ragebait, oder?",
    "Ehrenlos. Einfach mein Fell antippen.",
    "Bro, ich lieg hier.",
    "Cringe. Mach nochmal.",
    "Ich bin der Gamechanger hier. Checkst du?",
    "Vallah, ich bin süß.",
    "Noch einmal und ich hab einen Crashout.",
    "Sheesh. Meine Aura."
  ],
  "saved": [
    "Zack. Im Kasten.",
    "Karte gespeichert. Katze beeindruckt.",
    "Wissenshamster-Modus aktiviert.",
    "Sheesh, noch eine Karte.",
    "Das crazy. Einfach gespeichert.",
    "Vallah, im Kasten.",
    "Karte gespeichert. Aura +100.",
    "Wissensflex, checkst du?"
  ],
  "idle": [
    "Ich chill hier nur.",
    "Ich hab ne neue Tasse. Falls du fragst.",
    "Professionelles Rumliegen. Checkst du?",
    "Vallah, ich brauch Urlaub.",
    "Ich mach hier gar nichts und seh trotzdem gut aus.",
    "Meine Motivation ist gerade im Flugmodus.",
    "Ehrenlos müde.",
    "Miau. Das war’s eigentlich.",
    "Ich bin der Endgegner im Nichtstun.",
    "Ich habe Hunger!",
    "Meine Güte ist das heute wieder langweilig hier.",
    "Wann gibts Futter?"
  ]
};
export function createMessagePicker(random = Math.random) {
  let last;
  return situation => {
    const entries = messages[situation] || [];
    const choices = entries.filter(text => text !== last);
    if (!choices.length) return "";
    return last = choices[Math.floor(random()*choices.length)];
  };
}

// Auswahl aus den freigegebenen Sprüchen für den Lernabschluss.
export const rewards = {
  first: [['Herzchen'], ['Stabil, Diggi.', 'Bro hat einfach Wissen.']],
  secure: [['Männchen','Herzchen'], ['Ehrenlos gut.', 'Bro ist ein Gamechanger.']],
  small: [['Pfote zum Bildschirm'], ['Stabil, Brudi.', 'Wild.']],
  medium: [['Männchen'], ['Sheeeesh.', 'Das war schon ziemlich slay.']],
  large: [['Herumrollen'], ['Ich würde applaudieren, aber ich habe Pfoten.', 'Siuuu!']],
  rest: [['Kopf schief'], ['Passiert den besten Katzen.', 'Uff. Die Karte ist Ragebait.']],
  all: [['Herumrollen','Männchen'], ['Sheesh. Einfach durchgezogen.', 'Bildungsauftrag erfüllt.']],
  break: [['Gähnen','Strecken'], ['Vallah, jetzt wird gechillt.', 'Vallah, ich brauch Urlaub.']],
  goal: [['Herzchen','Herumrollen'], ['Siuuu! Feierabend.', 'Das war ehrenlos stabil.']]
};

// Auf der Startseite wird über Lucy gesprochen. Beim Antippen spricht sie selbst.
export const lucyLines = [
  'Lucy macht auch mit. Mental.',
  'Lucy überwacht das Ganze.',
  'Lucy ist fürs Anfeuern zuständig.',
  'Du lernst, Lucy glänzt.',
  'Lucy hält die Stellung. Im Liegen.',
  'Lucy glaubt an euch. Also an dich.',
  'Lucy drückt dir die Pfoten.',
  'Lucy ist emotional sehr beteiligt.',
  'Lucy unterstützt dich aus sicherer Entfernung.',
  'Lucy nickt gelegentlich zustimmend.',
  'Lucy kümmert sich um die Pausen.',
  'Lucy bringt Erfahrung mit. Im Chillen.',
  'Lucy sitzt das mit dir aus.',
  'Lucy übernimmt den gemütlichen Teil.',
  'Lucy hat extra ihre Augen aufgemacht.',
  'Lucy leistet moralischen Beistand. Horizontal.',
  'Teamwork. Du denkst, Lucy existiert.'
];

let lastLine;
export function pickLucyLine(random=Math.random) {
  // Auch beim Neuladen im selben Fenster keine direkte Wiederholung.
  try { lastLine ??= sessionStorage.getItem('miau-lucy-line'); } catch {}
  const choices=lucyLines.filter(line=>line!==lastLine);
  lastLine=choices[Math.floor(random()*choices.length)];
  try { sessionStorage.setItem('miau-lucy-line',lastLine); } catch {}
  return lastLine;
}

export function celebrationText(reaction, milestones) {
  const level=['small','medium','large'].indexOf(reaction);
  if (level>=0) return 'Schon '+milestones[level]+' Karten geübt!';
  if (reaction==='first') return 'Eine knifflige Karte geknackt!';
  if (reaction==='secure') return 'Eine knifflige Karte wieder gewusst!';
  if (reaction==='all') return 'Alle Karten einmal geübt!';
  return '';
}
