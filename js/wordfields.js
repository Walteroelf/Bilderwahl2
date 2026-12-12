/*
  Mitgelieferte Wortfelder mit Symbolen von BildWort (symbole.urff.app, CC BY 4.0).
  Die Bilder liegen in bildwort/<Name>.png.
  Eigene Änderungen an den Symbolen (siehe LICENSE.md): Schuhe, Socken und
  Handschuhe zu Paaren zusammengesetzt; Tomate, Karotte, Erdbeere, Kartoffel,
  Banane und Tablette als Einzelstück freigestellt.
  Tätigkeiten haben form "verb" und zusätzlich "third" (er/sie/es-Form: "schläft").
*/

const BILDWORT_LINKS =
  "<a href=\"https://symbole.urff.app\" target=\"_blank\" rel=\"noopener\">symbole.urff.app</a> · " +
  "<a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>";

const BILDWORT_CREDIT_HTML =
  "Symbole: " + BILDWORT_LINKS + ". Einige wurden bearbeitet (zu Paaren zusammengesetzt oder einzeln freigestellt).";

// Nur noch für Bilder, die aus älteren Versionen auf einem Gerät liegen
const ARASAAC_CREDIT_HTML =
  "Piktogramme: Sergio Palao. Herkunft: <a href=\"https://arasaac.org\" target=\"_blank\" rel=\"noopener\">ARASAAC</a>. " +
  "Lizenz: <a href=\"https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de\" target=\"_blank\" rel=\"noopener\">CC BY-NC-SA 4.0</a>. " +
  "Eigentum: Regierung von Aragón (Spanien).";

// Herkunftsangaben der mitgelieferten Bilder
const LIBRARY_CREDITS = ["ARASAAC", "BildWort"];

function getSymbolUrl(name) {
  return "bildwort/" + name + ".png";
}

function getWordImageUrl(word) {
  return getSymbolUrl(word.bildwort);
}

const WORD_FIELDS = [
  {
    id: "kleidung",
    name: "Kleidung",
    words: [
      { noun: "Schal", form: "der", bildwort: "schal" },
      { noun: "Mütze", form: "die", bildwort: "muetze" },
      { noun: "Jacke", form: "die", bildwort: "jacke" },
      { noun: "Hose", form: "die", bildwort: "hose" },
      { noun: "T-Shirt", form: "das", bildwort: "t-shirt" },
      { noun: "Pullover", form: "der", bildwort: "pullover" },
      { noun: "Kleid", form: "das", bildwort: "kleid" },
      { noun: "Rock", form: "der", bildwort: "rock" },
      { noun: "Schuhe", form: "pl", bildwort: "schuhe" },
      { noun: "Socken", form: "pl", bildwort: "socken" },
      { noun: "Handschuhe", form: "pl", bildwort: "handschuhe" },
      { noun: "Stiefel", form: "pl", bildwort: "stiefel" }
    ]
  },
  {
    id: "koerper",
    name: "Körper",
    words: [
      { noun: "Kopf", form: "der", bildwort: "kopf" },
      { noun: "Hand", form: "die", bildwort: "hand" },
      { noun: "Fuß", form: "der", bildwort: "fuss" },
      { noun: "Auge", form: "das", bildwort: "auge" },
      { noun: "Ohr", form: "das", bildwort: "ohr" },
      { noun: "Nase", form: "die", bildwort: "nase" },
      { noun: "Mund", form: "der", bildwort: "mund" },
      { noun: "Bauch", form: "der", bildwort: "bauch" },
      { noun: "Arm", form: "der", bildwort: "arm" },
      { noun: "Bein", form: "das", bildwort: "bein" },
      { noun: "Haare", form: "pl", bildwort: "haare" },
      { noun: "Zahn", form: "der", bildwort: "zahn" }
    ]
  },
  {
    id: "essen",
    name: "Essen und Trinken",
    words: [
      { noun: "Brot", form: "das", bildwort: "brot" },
      { noun: "Milch", form: "die", bildwort: "milch" },
      { noun: "Wasser", form: "das", bildwort: "wasser" },
      { noun: "Käse", form: "der", bildwort: "kaese" },
      { noun: "Ei", form: "das", bildwort: "ei" },
      { noun: "Nudeln", form: "pl", bildwort: "nudeln" },
      { noun: "Reis", form: "der", bildwort: "reis" },
      { noun: "Suppe", form: "die", bildwort: "suppe" },
      { noun: "Wurst", form: "die", bildwort: "wurst" },
      { noun: "Joghurt", form: "der", bildwort: "joghurt" },
      { noun: "Saft", form: "der", bildwort: "saft" },
      { noun: "Pizza", form: "die", bildwort: "pizza" }
    ]
  },
  {
    id: "obst-gemuese",
    name: "Obst und Gemüse",
    words: [
      { noun: "Apfel", form: "der", bildwort: "apfel" },
      { noun: "Banane", form: "die", bildwort: "banane" },
      { noun: "Birne", form: "die", bildwort: "birne" },
      { noun: "Erdbeere", form: "die", bildwort: "erdbeere" },
      { noun: "Orange", form: "die", bildwort: "orange" },
      { noun: "Trauben", form: "pl", bildwort: "trauben" },
      { noun: "Tomate", form: "die", bildwort: "tomate" },
      { noun: "Gurke", form: "die", bildwort: "gurke" },
      { noun: "Karotte", form: "die", bildwort: "karotte" },
      { noun: "Kartoffel", form: "die", bildwort: "kartoffel" },
      { noun: "Paprika", form: "die", bildwort: "paprika" },
      { noun: "Zitrone", form: "die", bildwort: "zitrone" }
    ]
  },
  {
    id: "schule",
    name: "Schule",
    words: [
      { noun: "Stift", form: "der", bildwort: "stift" },
      { noun: "Buch", form: "das", bildwort: "buch" },
      { noun: "Schere", form: "die", bildwort: "schere" },
      { noun: "Kleber", form: "der", bildwort: "kleber" },
      { noun: "Heft", form: "das", bildwort: "heft" },
      { noun: "Radiergummi", form: "der", bildwort: "radiergummi" },
      { noun: "Lineal", form: "das", bildwort: "lineal" },
      { noun: "Tafel", form: "die", bildwort: "tafel" },
      { noun: "Tisch", form: "der", bildwort: "tisch" },
      { noun: "Stuhl", form: "der", bildwort: "stuhl" },
      { noun: "Rucksack", form: "der", bildwort: "rucksack" },
      { noun: "Spitzer", form: "der", bildwort: "spitzer" }
    ]
  },
  {
    id: "tiere",
    name: "Tiere",
    words: [
      { noun: "Hund", form: "der", bildwort: "hund" },
      { noun: "Katze", form: "die", bildwort: "katze" },
      { noun: "Maus", form: "die", bildwort: "maus" },
      { noun: "Pferd", form: "das", bildwort: "pferd" },
      { noun: "Kuh", form: "die", bildwort: "kuh" },
      { noun: "Schwein", form: "das", bildwort: "schwein" },
      { noun: "Schaf", form: "das", bildwort: "schaf" },
      { noun: "Vogel", form: "der", bildwort: "vogel" },
      { noun: "Fisch", form: "der", bildwort: "fisch" },
      { noun: "Ente", form: "die", bildwort: "ente" },
      { noun: "Huhn", form: "das", bildwort: "huhn" },
      { noun: "Hase", form: "der", bildwort: "hase" }
    ]
  },
  {
    id: "bad-zuhause",
    name: "Bad und Zuhause",
    words: [
      { noun: "Zahnbürste", form: "die", bildwort: "zahnbuerste" },
      { noun: "Seife", form: "die", bildwort: "seife" },
      { noun: "Handtuch", form: "das", bildwort: "handtuch" },
      { noun: "Toilette", form: "die", bildwort: "toilette" },
      { noun: "Dusche", form: "die", bildwort: "dusche" },
      { noun: "Badewanne", form: "die", bildwort: "badewanne" },
      { noun: "Bett", form: "das", bildwort: "bett" },
      { noun: "Tür", form: "die", bildwort: "tuer" },
      { noun: "Fenster", form: "das", bildwort: "fenster" },
      { noun: "Lampe", form: "die", bildwort: "lampe" },
      { noun: "Kamm", form: "der", bildwort: "kamm" },
      { noun: "Sofa", form: "das", bildwort: "sofa" }
    ]
  },
  {
    id: "kueche",
    name: "Küche",
    words: [
      { noun: "Teller", form: "der", bildwort: "teller" },
      { noun: "Tasse", form: "die", bildwort: "tasse" },
      { noun: "Löffel", form: "der", bildwort: "loeffel" },
      { noun: "Gabel", form: "die", bildwort: "gabel" },
      { noun: "Messer", form: "das", bildwort: "messer" },
      { noun: "Glas", form: "das", bildwort: "glas" },
      { noun: "Flasche", form: "die", bildwort: "flasche" },
      { noun: "Topf", form: "der", bildwort: "topf" },
      { noun: "Pfanne", form: "die", bildwort: "pfanne" },
      { noun: "Kühlschrank", form: "der", bildwort: "kuehlschrank" },
      { noun: "Herd", form: "der", bildwort: "herd" },
      { noun: "Schüssel", form: "die", bildwort: "schuessel" }
    ]
  },
  {
    id: "spielzeug",
    name: "Spielzeug",
    words: [
      { noun: "Ball", form: "der", bildwort: "ball" },
      { noun: "Puppe", form: "die", bildwort: "puppe" },
      { noun: "Teddy", form: "der", bildwort: "teddy" },
      { noun: "Bausteine", form: "pl", bildwort: "bausteine" },
      { noun: "Puzzle", form: "das", bildwort: "puzzle" },
      { noun: "Roller", form: "der", bildwort: "roller" },
      { noun: "Rutsche", form: "die", bildwort: "rutsche" },
      { noun: "Schaukel", form: "die", bildwort: "schaukel" },
      { noun: "Fahrrad", form: "das", bildwort: "fahrrad" },
      { noun: "Kreisel", form: "der", bildwort: "kreisel" },
      { noun: "Trommel", form: "die", bildwort: "trommel" },
      { noun: "Spielzeugauto", form: "das", bildwort: "spielzeugauto" }
    ]
  },
  {
    id: "fahrzeuge",
    name: "Fahrzeuge",
    words: [
      { noun: "Auto", form: "das", bildwort: "auto" },
      { noun: "Bus", form: "der", bildwort: "bus" },
      { noun: "Zug", form: "der", bildwort: "zug" },
      { noun: "Flugzeug", form: "das", bildwort: "flugzeug" },
      { noun: "Schiff", form: "das", bildwort: "schiff" },
      { noun: "Traktor", form: "der", bildwort: "traktor" },
      { noun: "Lastwagen", form: "der", bildwort: "lastwagen" },
      { noun: "Motorrad", form: "das", bildwort: "motorrad" },
      { noun: "Hubschrauber", form: "der", bildwort: "hubschrauber" },
      { noun: "Feuerwehrauto", form: "das", bildwort: "feuerwehrauto" },
      { noun: "Polizeiauto", form: "das", bildwort: "polizeiauto" },
      { noun: "Krankenwagen", form: "der", bildwort: "krankenwagen" }
    ]
  },
  {
    id: "personen",
    name: "Personen",
    words: [
      { noun: "Mama", form: "die", bildwort: "mama" },
      { noun: "Papa", form: "der", bildwort: "papa" },
      { noun: "Baby", form: "das", bildwort: "baby" },
      { noun: "Oma", form: "die", bildwort: "oma" },
      { noun: "Opa", form: "der", bildwort: "opa" },
      { noun: "Junge", form: "der", bildwort: "junge" },
      { noun: "Mädchen", form: "das", bildwort: "maedchen" },
      { noun: "Polizist", form: "der", bildwort: "polizist" },
      { noun: "Feuerwehrmann", form: "der", bildwort: "feuerwehrmann" },
      { noun: "Lehrerin", form: "die", bildwort: "lehrerin" },
      { noun: "Arzt", form: "der", bildwort: "arzt" },
      { noun: "Koch", form: "der", bildwort: "koch" }
    ]
  },
  {
    id: "zootiere",
    name: "Zootiere",
    words: [
      { noun: "Löwe", form: "der", bildwort: "loewe" },
      { noun: "Elefant", form: "der", bildwort: "elefant" },
      { noun: "Giraffe", form: "die", bildwort: "giraffe" },
      { noun: "Affe", form: "der", bildwort: "affe" },
      { noun: "Zebra", form: "das", bildwort: "zebra" },
      { noun: "Tiger", form: "der", bildwort: "tiger" },
      { noun: "Bär", form: "der", bildwort: "baer" },
      { noun: "Krokodil", form: "das", bildwort: "krokodil" },
      { noun: "Schlange", form: "die", bildwort: "schlange" },
      { noun: "Pinguin", form: "der", bildwort: "pinguin" },
      { noun: "Nilpferd", form: "das", bildwort: "nilpferd" },
      { noun: "Kamel", form: "das", bildwort: "kamel" }
    ]
  },
  {
    id: "kleine-tiere",
    name: "Kleine Tiere",
    words: [
      { noun: "Biene", form: "die", bildwort: "biene" },
      { noun: "Spinne", form: "die", bildwort: "spinne" },
      { noun: "Schmetterling", form: "der", bildwort: "schmetterling" },
      { noun: "Ameise", form: "die", bildwort: "ameise" },
      { noun: "Marienkäfer", form: "der", bildwort: "marienkaefer" },
      { noun: "Schnecke", form: "die", bildwort: "schnecke" },
      { noun: "Wurm", form: "der", bildwort: "wurm" },
      { noun: "Fliege", form: "die", bildwort: "fliege" },
      { noun: "Raupe", form: "die", bildwort: "raupe" },
      { noun: "Igel", form: "der", bildwort: "igel" },
      { noun: "Frosch", form: "der", bildwort: "frosch" },
      { noun: "Libelle", form: "die", bildwort: "libelle" }
    ]
  },
  {
    id: "natur-wetter",
    name: "Natur und Wetter",
    words: [
      { noun: "Sonne", form: "die", bildwort: "sonne" },
      { noun: "Mond", form: "der", bildwort: "mond" },
      { noun: "Stern", form: "der", bildwort: "stern" },
      { noun: "Wolke", form: "die", bildwort: "wolke" },
      { noun: "Regen", form: "der", bildwort: "regen" },
      { noun: "Schnee", form: "der", bildwort: "schnee" },
      { noun: "Regenbogen", form: "der", bildwort: "regenbogen" },
      { noun: "Blitz", form: "der", bildwort: "blitz" },
      { noun: "Baum", form: "der", bildwort: "baum" },
      { noun: "Blume", form: "die", bildwort: "blume" },
      { noun: "Blatt", form: "das", bildwort: "blatt" },
      { noun: "Berg", form: "der", bildwort: "berg" }
    ]
  },
  {
    id: "musik",
    name: "Musikinstrumente",
    words: [
      { noun: "Gitarre", form: "die", bildwort: "gitarre" },
      { noun: "Trommel", form: "die", bildwort: "trommel" },
      { noun: "Flöte", form: "die", bildwort: "floete" },
      { noun: "Klavier", form: "das", bildwort: "klavier" },
      { noun: "Geige", form: "die", bildwort: "geige" },
      { noun: "Trompete", form: "die", bildwort: "trompete" },
      { noun: "Xylophon", form: "das", bildwort: "xylophon" },
      { noun: "Rassel", form: "die", bildwort: "rassel" },
      { noun: "Tamburin", form: "das", bildwort: "tamburin" },
      { noun: "Mundharmonika", form: "die", bildwort: "mundharmonika" },
      { noun: "Glocke", form: "die", bildwort: "glocke" },
      { noun: "Mikrofon", form: "das", bildwort: "mikrofon" }
    ]
  },
  {
    id: "fruehstueck",
    name: "Frühstück",
    words: [
      { noun: "Brötchen", form: "das", bildwort: "broetchen" },
      { noun: "Butter", form: "die", bildwort: "butter" },
      { noun: "Marmelade", form: "die", bildwort: "marmelade" },
      { noun: "Honig", form: "der", bildwort: "honig" },
      { noun: "Orangensaft", form: "der", bildwort: "orangensaft" },
      { noun: "Kakao", form: "der", bildwort: "kakao" },
      { noun: "Tee", form: "der", bildwort: "tee" },
      { noun: "Ei", form: "das", bildwort: "ei" },
      { noun: "Toast", form: "der", bildwort: "toast" },
      { noun: "Croissant", form: "das", bildwort: "croissant" },
      { noun: "Waffel", form: "die", bildwort: "waffel" },
      { noun: "Pfannkuchen", form: "der", bildwort: "pfannkuchen" }
    ]
  },
  {
    id: "feste",
    name: "Feste im Jahr",
    words: [
      { noun: "Weihnachtsbaum", form: "der", bildwort: "weihnachtsbaum" },
      { noun: "Geschenk", form: "das", bildwort: "geschenk" },
      { noun: "Kerze", form: "die", bildwort: "kerze" },
      { noun: "Weihnachtsmann", form: "der", bildwort: "weihnachtsmann" },
      { noun: "Schneemann", form: "der", bildwort: "schneemann" },
      { noun: "Osterhase", form: "der", bildwort: "osterhase" },
      { noun: "Osterei", form: "das", bildwort: "osterei" },
      { noun: "Kürbis", form: "der", bildwort: "kuerbis" },
      { noun: "Torte", form: "die", bildwort: "torte" },
      { noun: "Luftballon", form: "der", bildwort: "luftballon" },
      { noun: "Maske", form: "die", bildwort: "maske" },
      { noun: "Feuerwerk", form: "das", bildwort: "feuerwerk" }
    ]
  },
  {
    id: "gesundheit",
    name: "Arzt und Gesundheit",
    words: [
      { noun: "Pflaster", form: "das", bildwort: "pflaster" },
      { noun: "Tablette", form: "die", bildwort: "tablette" },
      { noun: "Fieberthermometer", form: "das", bildwort: "fieberthermometer" },
      { noun: "Spritze", form: "die", bildwort: "spritze" },
      { noun: "Verband", form: "der", bildwort: "verband" },
      { noun: "Rollstuhl", form: "der", bildwort: "rollstuhl" },
      { noun: "Krankenhaus", form: "das", bildwort: "krankenhaus" },
      { noun: "Krücke", form: "die", bildwort: "kruecke" },
      { noun: "Taschentuch", form: "das", bildwort: "taschentuch" },
      { noun: "Zahnpasta", form: "die", bildwort: "zahnpasta" },
      { noun: "Brille", form: "die", bildwort: "brille" },
      { noun: "Arztkoffer", form: "der", bildwort: "arztkoffer" }
    ]
  },
  {
    id: "haushalt-werkzeug",
    name: "Haushalt und Werkzeug",
    words: [
      { noun: "Besen", form: "der", bildwort: "besen" },
      { noun: "Eimer", form: "der", bildwort: "eimer" },
      { noun: "Staubsauger", form: "der", bildwort: "staubsauger" },
      { noun: "Schwamm", form: "der", bildwort: "schwamm" },
      { noun: "Waschmaschine", form: "die", bildwort: "waschmaschine" },
      { noun: "Bügeleisen", form: "das", bildwort: "buegeleisen" },
      { noun: "Hammer", form: "der", bildwort: "hammer" },
      { noun: "Säge", form: "die", bildwort: "saege" },
      { noun: "Zange", form: "die", bildwort: "zange" },
      { noun: "Schraubenzieher", form: "der", bildwort: "schraubenzieher" },
      { noun: "Nagel", form: "der", bildwort: "nagel" },
      { noun: "Leiter", form: "die", bildwort: "leiter" }
    ]
  },
  {
    id: "taetigkeiten",
    name: "Tätigkeiten",
    words: [
      { noun: "schlafen", form: "verb", third: "schläft", bildwort: "schlafen" },
      { noun: "essen", form: "verb", third: "isst", bildwort: "essen" },
      { noun: "trinken", form: "verb", third: "trinkt", bildwort: "trinken" },
      { noun: "malen", form: "verb", third: "malt", bildwort: "malen" },
      { noun: "lesen", form: "verb", third: "liest", bildwort: "lesen" },
      { noun: "laufen", form: "verb", third: "läuft", bildwort: "laufen" },
      { noun: "schwimmen", form: "verb", third: "schwimmt", bildwort: "schwimmen" },
      { noun: "singen", form: "verb", third: "singt", bildwort: "singen" },
      { noun: "tanzen", form: "verb", third: "tanzt", bildwort: "tanzen" },
      { noun: "weinen", form: "verb", third: "weint", bildwort: "weinen" },
      { noun: "klettern", form: "verb", third: "klettert", bildwort: "klettern" },
      { noun: "kochen", form: "verb", third: "kocht", bildwort: "kochen" }
    ]
  }
];
