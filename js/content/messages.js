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
