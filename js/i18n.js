// Everything Bib says, and the few labels in the parent area, in three languages.
// A value can be an array: one entry is picked at random (for variety).

import { getState } from './storage.js';

export const LANGS = [
  { id: 'it', speech: 'it-IT' },
  { id: 'fr', speech: 'fr-FR' },
  { id: 'en', speech: 'en-GB' },
];

// Flags drawn as SVG (emoji flags don't show on Windows).
let flagN = 0;
export function flagSVG(id) {
  if (id === 'it' || id === 'fr') {
    const c = id === 'it' ? ['#009246', '#ffffff', '#ce2b37'] : ['#0055a4', '#ffffff', '#ef4135'];
    return `<svg class="flag-svg" viewBox="0 0 3 2"><rect width="1" height="2" fill="${c[0]}"/><rect x="1" width="1" height="2" fill="${c[1]}"/><rect x="2" width="1" height="2" fill="${c[2]}"/></svg>`;
  }
  const cid = `uk${++flagN}`;
  return `<svg class="flag-svg" viewBox="0 0 60 40" preserveAspectRatio="none"><clipPath id="${cid}"><path d="M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z"/></clipPath><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="8"/><path d="M0,0 L60,40 M60,0 L0,40" clip-path="url(#${cid})" stroke="#C8102E" stroke-width="5"/><path d="M30,0 v40 M0,20 h60" stroke="#fff" stroke-width="12"/><path d="M30,0 v40 M0,20 h60" stroke="#C8102E" stroke-width="7"/></svg>`;
}

const T = {
  // ---------- Bib: general ----------
  hello: {
    it: 'Ciao {name}! Io sono Bib, il robot degli scacchi! Vuoi giocare con me?',
    fr: 'Salut {name} ! Je suis Bib, le robot des échecs ! Tu veux jouer avec moi ?',
    en: "Hi {name}! I'm Bib, the chess robot! Do you want to play with me?",
  },
  // ---------- Santa's Christmas message (shown once after the name) ----------
  // {kid} = the child's name, or "this boy/girl" when no name was given.
  santa_1: {
    it: 'Oh oh oh! Ciao {name}! Sono Babbo Natale!',
    fr: "Ho ho ho ! Bonjour {name} ! C'est moi, le Père Noël !",
    en: "Ho ho ho! Hello {name}! It's me, Santa Claus!",
  },
  santa_2: {
    it: "Questo gioco non l'ho comprato in un negozio, no no no! L'ha costruito apposta per te il mio elfo ingegnere: il super-mega-iper-intelligentissimo Elfo Tesoiz!",
    fr: "Ce jeu, je ne l'ai pas acheté dans un magasin, non non non ! C'est mon lutin ingénieur qui l'a fabriqué exprès pour toi : le super-méga-hyper-intelligentissime Lutin Tesoiz !",
    en: "I didn't buy this game in a shop, no no no! My engineer elf built it just for you: the super-duper-mega-clever Elf Tesoiz!",
  },
  santa_3: {
    it: 'Ha lavorato giorno e notte, con un cacciavite, tre biscotti e una tazza di cioccolata calda... e alla fine, puff, è nato Bib!',
    fr: 'Il a travaillé jour et nuit, avec un tournevis, trois biscuits et une tasse de chocolat chaud... et à la fin, pouf, Bib est né !',
    en: 'He worked day and night, with a screwdriver, three cookies and a mug of hot chocolate... and in the end, poof, Bib was born!',
  },
  santa_4: {
    it: "Adesso ti dico un segreto... Quest'anno, sulla mia lista, eri {scritto|scritta} un po' nella colonna dei bravi... e un po' nella colonna dei carletti!",
    fr: 'Maintenant, je te dis un secret... Cette année, sur ma liste, tu étais un peu dans la colonne des enfants sages... et un peu dans la colonne des petits clowns !',
    en: 'Now let me tell you a secret... This year, on my list, you were a little bit in the good column... and a little bit in the cheeky monkey column!',
  },
  santa_5: {
    it: "Ma l'elfo Tesoiz ha detto: «Babbo, {kid} è un po' {carletto|carletta}, però è {simpaticissimo|simpaticissima}! {Facciamogli|Facciamole} un regalo speciale!» E io ho detto: ma certo! Oh oh oh!",
    fr: "Mais le lutin Tesoiz a dit : « Père Noël, {kid} fait un peu le clown, mais {il|elle} est tellement drôle ! Faisons-lui un cadeau spécial ! » Et moi, j'ai dit : bien sûr ! Ho ho ho !",
    en: 'But Elf Tesoiz said: "Santa, {kid} is a bit of a cheeky monkey, but {he|she} is super funny! Let\'s give {him|her} a special present!" And I said: of course! Ho ho ho!',
  },
  santa_6: {
    it: 'Promettimi solo una cosa: gioca tanto con Bib, diventa {un campione|una campionessa} di scacchi... e fai un pochino meno {il carletto|la carletta}! Buon Natale, {name}!',
    fr: 'Promets-moi juste une chose : joue beaucoup avec Bib, deviens {un champion|une championne} des échecs... et fais un tout petit peu moins le clown ! Joyeux Noël, {name} !',
    en: 'Promise me just one thing: play lots with Bib, become a chess champion... and be a tiny bit less of a cheeky monkey! Merry Christmas, {name}!',
  },
  santa_bib: {
    it: 'Bip bip! Grazie Babbo Natale! Andiamo a giocare, {name}!',
    fr: 'Bip bip ! Merci Père Noël ! Allons jouer, {name} !',
    en: "Beep beep! Thank you, Santa! Let's go and play, {name}!",
  },
  p_santa: {
    it: '🎅 Rivedi il messaggio di Babbo Natale',
    fr: '🎅 Revoir le message du Père Noël',
    en: "🎅 Replay Santa's message",
  },

  // Easter egg: tap Bib 4+ times quickly on the home screen. One line is picked, never repeating until all are used.
  easter: {
    it: [
      '{name}, non fare {il carletto|la carletta}!!!',
      'Ehi! Mi fai il solletico ai circuiti!',
      'Basta, basta! Mi si sono incrociati i bulloni!',
      '{name}, guarda che ti mangio come un pedone!',
      'Ahia! Non sono mica un campanello!',
      'Uffa! Adesso ti faccio scacco al naso!',
      "Bip... bop... bup... mi gira la testa! Dov'è la scacchiera?",
      'Errore 404: pazienza non trovata!',
      'Attenzione, attenzione! Robot in modalità frullatore!',
      'Ho visto le stelle... e anche qualche alfiere!',
      '{name}, se continui mi trasformo in una lavatrice!',
      'Così mi consumi i pulsanti!',
      'Ti avviso: anche il re si arrabbia quando lo tocchi troppo!',
      'Bip bip! Chiamo Chip, il mio cane robot, che ti fa le coccole!',
      'Il mio cervello elettronico dice: {questo bambino|questa bambina} è un terremoto!',
      '{name}, sei più veloce di un cavallo che salta!',
      'Se mi tocchi ancora, la prossima partita la vinco io con un pedone solo!',
      '{Attento|Attenta}, sto per fare un rutto robotico... BUUURP-BIP!',
      '{Fermo|Ferma}! Sto aggiornando il sistema... 1%... 2%... scherzo!',
      '{name}, smettila, o dico a papà che hai mangiato tutti i biscotti!',
    ],
    fr: [
      '{name}, arrête de faire le clown !!!',
      'Hé ! Tu chatouilles mes circuits !',
      'Stop, stop ! Mes boulons sont tout emmêlés !',
      '{name}, attention, je vais te manger comme un pion !',
      'Aïe ! Je ne suis pas une sonnette !',
      'Pfff ! Je vais faire échec à ton nez !',
      "Bip... bop... boup... j'ai la tête qui tourne ! Où est l'échiquier ?",
      'Erreur 404 : patience introuvable !',
      'Attention, attention ! Robot en mode mixeur !',
      "J'ai vu trente-six chandelles... et quelques fous !",
      '{name}, si tu continues, je me transforme en machine à laver !',
      'Tu vas user mes boutons !',
      'Je te préviens : même le roi se fâche quand on le touche trop !',
      "Bip bip ! J'appelle Chip, mon chien robot, pour qu'il te fasse des câlins !",
      'Mon cerveau électronique dit : {ce garçon|cette fille} est une vraie tornade !',
      "{name}, tu es plus rapide qu'un cavalier qui saute !",
      'Si tu me touches encore, je gagne la prochaine partie avec un seul pion !',
      'Attention, je vais faire un rot de robot... BEUUURP-BIP !',
      'Stop ! Mise à jour du système... 1 %... 2 %... je rigole !',
      '{name}, arrête, ou je dis à papa que tu as mangé tous les biscuits !',
    ],
    en: [
      '{name}, stop being a cheeky monkey!!!',
      "Hey! You're tickling my circuits!",
      'Stop, stop! My bolts are all tangled up!',
      "{name}, watch out, I'll capture you like a pawn!",
      "Ouch! I'm not a doorbell!",
      "Hmph! I'm going to put your nose in check!",
      "Beep... boop... bop... my head is spinning! Where's the chessboard?",
      'Error 404: patience not found!',
      'Warning, warning! Robot in blender mode!',
      "I'm seeing stars... and a few bishops too!",
      "{name}, if you keep going, I'll turn into a washing machine!",
      "You're going to wear out my buttons!",
      "I'm warning you: even the king gets grumpy when you poke him too much!",
      "Beep beep! I'm calling Chip, my robot dog, to give you cuddles!",
      'My electronic brain says: this kid is a little tornado!',
      "{name}, you're faster than a jumping knight!",
      "Poke me again and I'll win the next game with just one pawn!",
      "Careful, I'm about to do a robot burp... BUUURP-BEEP!",
      'Freeze! Updating system... 1%... 2%... just kidding!',
      "{name}, stop it, or I'll tell Daddy you ate all the cookies!",
    ],
  },
  name_ask: {
    it: 'Ciao! Io sono Bib, il robot degli scacchi! Come ti chiami? Chiedi a mamma o papà di scrivere il tuo nome qui sotto.',
    fr: "Salut ! Je suis Bib, le robot des échecs ! Comment tu t'appelles ? Demande à maman ou papa d'écrire ton prénom ici.",
    en: "Hi! I'm Bib, the chess robot! What's your name? Ask Mum or Dad to type your name below.",
  },
  name_nice: {
    it: 'Che bel nome! Piacere di conoscerti, {name}! Andiamo a giocare!',
    fr: 'Quel joli prénom ! Enchanté, {name} ! Allons jouer !',
    en: "What a lovely name! Nice to meet you, {name}! Let's go and play!",
  },
  gender_ask: {
    it: 'Sei un bambino o una bambina, {name}? Tocca il disegno giusto!',
    fr: 'Tu es un garçon ou une fille, {name} ? Touche le bon dessin !',
    en: 'Are you a boy or a girl, {name}? Tap the right picture!',
  },
  name_placeholder: { it: 'Nome', fr: 'Prénom', en: 'Name' },
  p_gender: { it: 'Bambino o bambina', fr: 'Garçon ou fille', en: 'Boy or girl' },
  p_boy: { it: 'Bambino', fr: 'Garçon', en: 'Boy' },
  p_girl: { it: 'Bambina', fr: 'Fille', en: 'Girl' },
  p_name: { it: 'Nome del bambino', fr: "Prénom de l'enfant", en: "Child's name" },
  p_gate_title: { it: 'Solo per i grandi! 🧮', fr: 'Réservé aux grands ! 🧮', en: 'Grown-ups only! 🧮' },
  p_gate_hint: {
    it: "Rispondi alle due domande per entrare nell'area genitori.",
    fr: "Réponds aux deux questions pour entrer dans l'espace parents.",
    en: 'Answer both questions to open the parent area.',
  },
  p_gate_wrong: { it: 'Risposta sbagliata!', fr: 'Mauvaise réponse !', en: 'Wrong answer!' },
  p_child: { it: 'Bambino / bambina', fr: 'Enfant', en: 'Child' },
  p_santaNext: {
    it: 'Babbo Natale alla prossima apertura',
    fr: "Père Noël à la prochaine ouverture",
    en: 'Santa at next opening',
  },
  santa_gift: {
    it: 'Un regalo per te! Toccalo per aprirlo!',
    fr: 'Un cadeau pour toi ! Touche-le pour l\'ouvrir !',
    en: 'A present for you! Tap it to open it!',
  },
  langChanged: {
    it: 'Parliamo italiano!',
    fr: 'On parle français !',
    en: "Let's speak English!",
  },
  map: {
    it: 'Scegli un pianeta, {name}! Su ogni pianeta vive un pezzo degli scacchi.',
    fr: 'Choisis une planète, {name} ! Sur chaque planète vit une pièce des échecs.',
    en: 'Pick a planet, {name}! A chess piece lives on each planet.',
  },
  locked: {
    it: 'Questo pianeta è chiuso. Prima finisci il pianeta di prima!',
    fr: "Cette planète est fermée. Termine d'abord la planète d'avant !",
    en: 'This planet is locked. Finish the planet before it first!',
  },
  soon: {
    it: 'Questo pianeta arriverà presto! Bip bip!',
    fr: 'Cette planète arrive bientôt ! Bip bip !',
    en: 'This planet is coming soon! Beep beep!',
  },
  good: {
    it: ['Fantastico, {name}!', 'Fantastico!', 'Super!', 'Bip bip, ben fatto, {name}!', 'Perfetto!'],
    fr: ['Bravo, {name} !', 'Fantastique !', 'Super !', 'Bip bip, bien joué, {name} !', 'Parfait !'],
    en: ['Great job, {name}!', 'Fantastic!', 'Super!', 'Beep beep, well done, {name}!', 'Perfect!'],
  },
  oops: {
    it: ['Ops! Prova ancora!', 'Quasi! Guarda le luci verdi.', 'Non lì! Riprova!'],
    fr: ['Oups ! Essaie encore !', 'Presque ! Regarde les lumières vertes.', 'Pas là ! Réessaie !'],
    en: ['Oops! Try again!', 'Almost! Look at the green lights.', 'Not there! Try again!'],
  },
  hint: {
    it: 'Tocca una luce verde!',
    fr: 'Touche une lumière verte !',
    en: 'Tap a green light!',
  },
  levelWin: {
    it: ['Ce l\'hai fatta, {name}!', 'Evviva! Ce l\'hai fatta!'],
    fr: ['Tu as réussi, {name} !', 'Hourra ! Tu as réussi !'],
    en: ['You did it, {name}!', 'Hooray! You did it!'],
  },
  stuck: {
    it: 'Oh oh, così non si può finire. Ricominciamo!',
    fr: 'Oh oh, comme ça on ne peut pas finir. On recommence !',
    en: "Uh oh, we can't finish like this. Let's start again!",
  },
  tooMany: {
    it: 'Oh oh, così servono troppe mosse! Riproviamo.',
    fr: 'Oh oh, comme ça il faut trop de coups ! On réessaie.',
    en: "Uh oh, that needs too many moves! Let's try again.",
  },
  lessonDone: {
    it: 'Evviva, {name}! Hai finito il pianeta! Ecco un pezzo nuovo per il tuo robot!',
    fr: 'Hourra, {name} ! Tu as fini la planète ! Voici une nouvelle pièce pour ton robot !',
    en: 'Hooray, {name}! You finished the planet! Here is a new part for your robot!',
  },
  lessonAgain: {
    it: 'Evviva, {name}! Hai finito di nuovo il pianeta!',
    fr: 'Bravo, {name} ! Tu as encore fini la planète !',
    en: 'Awesome, {name}! You finished the planet again!',
  },
  garage: {
    it: 'Questo è il tuo robot, {name}! Tocca un colore per dipingerlo.',
    fr: 'Voici ton robot, {name} ! Touche une couleur pour le peindre.',
    en: 'This is your robot, {name}! Tap a color to paint it.',
  },
  garageColor: {
    it: ['Che bel colore!', 'Bellissimo!', 'Mi piace!'],
    fr: ['Quelle jolie couleur !', 'Très beau !', "J'adore !"],
    en: ['What a nice color!', 'Beautiful!', 'I love it!'],
  },
  garageEmpty: {
    it: 'Finisci i pianeti per trovare i pezzi del robot!',
    fr: 'Termine les planètes pour trouver les pièces du robot !',
    en: 'Finish the planets to find robot parts!',
  },
  style_robot: {
    it: 'Pezzi robot!', fr: 'Pièces robots !', en: 'Robot pieces!',
  },
  style_classic: {
    it: 'Pezzi classici!', fr: 'Pièces classiques !', en: 'Classic pieces!',
  },

  // ---------- Planet names ----------
  planet_pawn: { it: 'Il pianeta del Pedone', fr: 'La planète du Pion', en: 'The Pawn planet' },
  planet_rook: { it: 'Il pianeta della Torre', fr: 'La planète de la Tour', en: 'The Rook planet' },
  planet_bishop: { it: "Il pianeta dell'Alfiere", fr: 'La planète du Fou', en: 'The Bishop planet' },
  planet_queen: { it: 'Il pianeta della Regina', fr: 'La planète de la Dame', en: 'The Queen planet' },
  planet_knight: { it: 'Il pianeta del Cavallo', fr: 'La planète du Cavalier', en: 'The Knight planet' },
  planet_king: { it: 'Il pianeta del Re', fr: 'La planète du Roi', en: 'The King planet' },
  planet_bonus: { it: 'Il pianeta delle sorprese', fr: 'La planète des surprises', en: 'The surprise planet' },
  planet_mate: { it: 'Il pianeta dello scacco matto', fr: "La planète de l'échec et mat", en: 'The checkmate planet' },

  // ---------- Pawn lesson ----------
  pawn_intro: {
    it: 'Questo è il Pedone. È un piccolo robot soldato!',
    fr: "Voici le Pion. C'est un petit robot soldat !",
    en: "This is the Pawn. It's a little soldier robot!",
  },
  pawn_move: {
    it: 'Il pedone cammina sempre in avanti, un passo alla volta. Non torna mai indietro!',
    fr: 'Le pion marche toujours en avant, un pas à la fois. Il ne recule jamais !',
    en: 'The pawn always walks forward, one step at a time. It never goes back!',
  },
  pawn_double: {
    it: 'Ma la prima volta che si muove, può fare due passi!',
    fr: "Mais la première fois qu'il bouge, il peut faire deux pas !",
    en: 'But the first time it moves, it can take two steps!',
  },
  pawn_game1: {
    it: 'Ora tocca a te! Prendi tutte le stelle!',
    fr: 'À toi ! Attrape toutes les étoiles !',
    en: 'Your turn! Grab all the stars!',
  },
  pawn_capture: {
    it: 'Il pedone mangia in diagonale: un passo in avanti, di lato. Così!',
    fr: 'Le pion mange en diagonale : un pas en avant, sur le côté. Comme ça !',
    en: 'The pawn captures diagonally: one step forward, to the side. Like this!',
  },
  pawn_block: {
    it: 'Attenzione! Se un robot è proprio davanti, il pedone si ferma. Non può mangiarlo!',
    fr: 'Attention ! Si un robot est juste devant, le pion s\'arrête. Il ne peut pas le manger !',
    en: "Watch out! If a robot is right in front, the pawn stops. It can't capture it!",
  },
  pawn_game2: {
    it: 'Mangia tutti i robot cattivi!',
    fr: 'Mange tous les méchants robots !',
    en: 'Capture all the bad robots!',
  },
  pawn_game3: {
    it: 'Mangia il robot di lato e poi prendi la stella!',
    fr: "Mange le robot sur le côté, puis attrape l'étoile !",
    en: 'Capture the robot on the side, then grab the star!',
  },

  // ---------- Rook lesson ----------
  rook_intro: {
    it: 'Questa è la Torre. È un robot fortissimo, a forma di castello!',
    fr: "Voici la Tour. C'est un robot très fort, en forme de château !",
    en: "This is the Rook. It's a super strong robot shaped like a castle!",
  },
  rook_move: {
    it: 'La torre va dritta, come un treno! Avanti, indietro, a destra e a sinistra.',
    fr: 'La tour va tout droit, comme un train ! En avant, en arrière, à droite et à gauche.',
    en: 'The rook goes straight, like a train! Forward, back, right and left.',
  },
  rook_far: {
    it: 'E può andare lontano quanto vuole!',
    fr: "Et elle peut aller aussi loin qu'elle veut !",
    en: 'And it can go as far as it wants!',
  },
  rook_game1: {
    it: 'Prendi tutte le stelle con la torre!',
    fr: 'Attrape toutes les étoiles avec la tour !',
    en: 'Grab all the stars with the rook!',
  },
  rook_block: {
    it: 'La torre non può saltare. Se un robot è sulla strada, si ferma. Ma i robot cattivi li può mangiare!',
    fr: 'La tour ne peut pas sauter. Si un robot est sur la route, elle s\'arrête. Mais elle peut manger les méchants robots !',
    en: "The rook can't jump. If a robot is in the way, it stops. But it can capture the bad robots!",
  },
  rook_game2: {
    it: 'Mangia tutti i robot cattivi!',
    fr: 'Mange tous les méchants robots !',
    en: 'Capture all the bad robots!',
  },
  rook_game3: {
    it: 'Sfida! Arriva alla stella con solo due mosse!',
    fr: "Défi ! Va jusqu'à l'étoile en deux coups seulement !",
    en: 'Challenge! Reach the star in just two moves!',
  },

  // ---------- Bishop lesson ----------
  bishop_intro: {
    it: "Questo è l'Alfiere. È un robot con il cappello a punta!",
    fr: "Voici le Fou. C'est un robot avec un chapeau pointu !",
    en: "This is the Bishop. It's a robot with a pointy hat!",
  },
  bishop_move: {
    it: "L'alfiere va in diagonale, di traverso, lontano quanto vuole!",
    fr: "Le fou va en diagonale, de travers, aussi loin qu'il veut !",
    en: 'The bishop goes diagonally, on a slant, as far as it wants!',
  },
  bishop_color: {
    it: "Guarda! L'alfiere resta sempre sul suo colore. Se parte da una casa scura, va solo sulle case scure!",
    fr: "Regarde ! Le fou reste toujours sur sa couleur. S'il part d'une case foncée, il va seulement sur les cases foncées !",
    en: 'Look! The bishop always stays on its color. If it starts on a dark square, it only goes on dark squares!',
  },
  bishop_game1: {
    it: "Prendi tutte le stelle con l'alfiere!",
    fr: 'Attrape toutes les étoiles avec le fou !',
    en: 'Grab all the stars with the bishop!',
  },
  bishop_block: {
    it: "Anche l'alfiere non può saltare. Ma può mangiare i robot cattivi sulla sua strada!",
    fr: 'Le fou non plus ne peut pas sauter. Mais il peut manger les méchants robots sur sa route !',
    en: "The bishop can't jump either. But it can capture the bad robots in its way!",
  },
  bishop_game2: {
    it: 'Mangia tutti i robot cattivi!',
    fr: 'Mange tous les méchants robots !',
    en: 'Capture all the bad robots!',
  },
  bishop_game3: {
    it: 'Sfida! Arriva alla stella con solo due mosse!',
    fr: "Défi ! Va jusqu'à l'étoile en deux coups seulement !",
    en: 'Challenge! Reach the star in just two moves!',
  },

  // ---------- Queen lesson ----------
  queen_intro: {
    it: 'Questa è la Regina. È il robot più potente di tutti!',
    fr: "Voici la Dame. C'est le robot le plus puissant de tous !",
    en: "This is the Queen. She's the most powerful robot of all!",
  },
  queen_move: {
    it: "La regina va dritta come la torre, e in diagonale come l'alfiere. Può andare dappertutto!",
    fr: 'La dame va tout droit comme la tour, et en diagonale comme le fou. Elle peut aller partout !',
    en: 'The queen goes straight like the rook, and diagonally like the bishop. She can go everywhere!',
  },
  queen_game1: {
    it: 'Prendi tutte le stelle con la regina!',
    fr: 'Attrape toutes les étoiles avec la dame !',
    en: 'Grab all the stars with the queen!',
  },
  queen_block: {
    it: 'Neanche la regina può saltare. Ma i robot cattivi li può mangiare!',
    fr: 'La dame non plus ne peut pas sauter. Mais elle peut manger les méchants robots !',
    en: "The queen can't jump either. But she can capture the bad robots!",
  },
  queen_game2: {
    it: 'Mangia tutti i robot cattivi!',
    fr: 'Mange tous les méchants robots !',
    en: 'Capture all the bad robots!',
  },
  queen_game3: {
    it: 'Sfida! Prendi le due stelle con solo due mosse!',
    fr: 'Défi ! Attrape les deux étoiles en deux coups seulement !',
    en: 'Challenge! Grab both stars in just two moves!',
  },

  // ---------- Knight lesson ----------
  knight_intro: {
    it: 'Questo è il Cavallo. È un robot-cavallo che salta!',
    fr: "Voici le Cavalier. C'est un robot-cheval qui saute !",
    en: "This is the Knight. It's a robot horse that jumps!",
  },
  knight_move: {
    it: 'Il cavallo salta a forma di L: due passi dritti e uno di lato. Hop!',
    fr: 'Le cavalier saute en forme de L : deux pas tout droit et un pas sur le côté. Hop !',
    en: 'The knight jumps in an L shape: two steps straight and one to the side. Hop!',
  },
  knight_jump: {
    it: "Il cavallo è l'unico che può saltare sopra gli altri robot!",
    fr: "Le cavalier est le seul qui peut sauter par-dessus les autres robots !",
    en: 'The knight is the only one that can jump over other robots!',
  },
  knight_game1: {
    it: 'Salta e prendi tutte le stelle!',
    fr: 'Saute et attrape toutes les étoiles !',
    en: 'Jump and grab all the stars!',
  },
  knight_game2: {
    it: 'Salta sui robot cattivi e mangiali tutti!',
    fr: 'Saute sur les méchants robots et mange-les tous !',
    en: 'Jump on the bad robots and capture them all!',
  },
  knight_game3: {
    it: 'Sfida! Arriva alla stella con solo due salti!',
    fr: "Défi ! Va jusqu'à l'étoile en deux sauts seulement !",
    en: 'Challenge! Reach the star in just two jumps!',
  },

  // ---------- King lesson ----------
  king_intro: {
    it: 'Questo è il Re. È il capo di tutti i robot, il pezzo più importante!',
    fr: "Voici le Roi. C'est le chef de tous les robots, la pièce la plus importante !",
    en: "This is the King. He's the boss of all the robots, the most important piece!",
  },
  king_move: {
    it: 'Il re fa un passo solo, ma in tutte le direzioni!',
    fr: 'Le roi fait un seul pas, mais dans toutes les directions !',
    en: 'The king takes just one step, but in any direction!',
  },
  king_game1: {
    it: 'Passo dopo passo, prendi tutte le stelle!',
    fr: 'Pas à pas, attrape toutes les étoiles !',
    en: 'Step by step, grab all the stars!',
  },
  king_danger: {
    it: 'Attenzione! Il re non può mai andare dove un robot cattivo lo può mangiare. Le case rosse sono pericolose!',
    fr: 'Attention ! Le roi ne peut jamais aller là où un méchant robot peut le manger. Les cases rouges sont dangereuses !',
    en: 'Watch out! The king can never go where a bad robot could capture him. The red squares are dangerous!',
  },
  king_game2: {
    it: 'Porta il re alla stella, ma non passare sulle case rosse!',
    fr: "Emmène le roi jusqu'à l'étoile, mais ne passe pas sur les cases rouges !",
    en: "Take the king to the star, but don't step on the red squares!",
  },
  king_game3: {
    it: 'Mangia i robot cattivi, ma stai lontano dalle case rosse!',
    fr: 'Mange les méchants robots, mais reste loin des cases rouges !',
    en: 'Capture the bad robots, but stay away from the red squares!',
  },
  king_no: {
    it: 'No! Lì il re è in pericolo!',
    fr: 'Non ! Là, le roi est en danger !',
    en: 'No! The king would be in danger there!',
  },

  // ---------- Robot hunt ----------
  hunt_intro: {
    it: 'Caccia al robot! Hai una squadra di robot. Scegli quello giusto per mangiare il robot con il bersaglio, con una mossa sola!',
    fr: 'La chasse aux robots ! Tu as une équipe de robots. Choisis le bon pour manger le robot avec la cible, en un seul coup !',
    en: 'Robot hunt! You have a team of robots. Pick the right one to capture the robot with the target, in just one move!',
  },
  hunt_demo: {
    it: 'Guarda: il cavallo non ci arriva, ma la torre sì! Gnam!',
    fr: "Regarde : le cavalier n'y arrive pas, mais la tour oui ! Miam !",
    en: "Look: the knight can't reach it, but the rook can! Yum!",
  },
  hunt_queen: {
    it: 'Mangia la regina con il bersaglio! Quale robot ci arriva?',
    fr: 'Mange la dame avec la cible ! Quel robot peut y aller ?',
    en: 'Capture the queen with the target! Which robot can reach it?',
  },
  hunt_king: {
    it: 'Acchiappa il re con il bersaglio! Quale robot ci arriva?',
    fr: 'Attrape le roi avec la cible ! Quel robot peut y aller ?',
    en: 'Catch the king with the target! Which robot can reach it?',
  },
  hunt_rook: {
    it: 'Mangia la torre con il bersaglio! Quale robot ci arriva?',
    fr: 'Mange la tour avec la cible ! Quel robot peut y aller ?',
    en: 'Capture the rook with the target! Which robot can reach it?',
  },
  hunt_yes: {
    it: ['Preso! Hai scelto il robot giusto, {name}!', 'Bersaglio colpito! {Bravissimo|Bravissima}!'],
    fr: ['Attrapé ! Tu as choisi le bon robot, {name} !', 'Cible touchée ! Bravo !'],
    en: ['Got it! You picked the right robot, {name}!', 'Bullseye! Well done!'],
  },
  hunt_no: {
    it: 'Non quello! Devi mangiare il robot con il bersaglio. Riprova!',
    fr: 'Pas celui-là ! Tu dois manger le robot avec la cible. Réessaie !',
    en: 'Not that one! You must capture the robot with the target. Try again!',
  },
  planet_hunt: { it: 'Il pianeta della caccia', fr: 'La planète de la chasse', en: 'The hunt planet' },

  // ---------- Surprise planet: promotion + castling ----------
  bonus_intro: {
    it: '{Benvenuto|Benvenuta} sul pianeta delle sorprese! Qui ti insegno due trucchi magici degli scacchi!',
    fr: "Bienvenue sur la planète des surprises ! Ici je t'apprends deux tours magiques des échecs !",
    en: "Welcome to the surprise planet! Here I'll teach you two magic chess tricks!",
  },
  promo_demo: {
    it: 'Primo trucco: quando il pedone arriva in fondo alla scacchiera, si trasforma in una regina!',
    fr: "Premier tour : quand le pion arrive au bout de l'échiquier, il se transforme en dame !",
    en: 'First trick: when the pawn reaches the far end of the board, it turns into a queen!',
  },
  promo_game: {
    it: 'Porta il pedone in fondo, poi prendi le stelle con la regina!',
    fr: "Emmène le pion jusqu'au bout, puis attrape les étoiles avec la dame !",
    en: 'Take the pawn to the end, then grab the stars with the queen!',
  },
  promo_game2: {
    it: 'Mangia il robot cattivo, trasforma il pedone e vola alla stella!',
    fr: "Mange le méchant robot, transforme le pion et file vers l'étoile !",
    en: 'Capture the bad robot, transform the pawn and fly to the star!',
  },
  promo_yes: {
    it: 'Wow! Il pedone è diventato una regina!',
    fr: 'Waouh ! Le pion est devenu une dame !',
    en: 'Wow! The pawn became a queen!',
  },
  castle_demo: {
    it: "Secondo trucco: l'arrocco! Il re fa due passi verso la torre, e la torre salta dall'altra parte. Così il re è al sicuro!",
    fr: "Deuxième tour : le roque ! Le roi fait deux pas vers la tour, et la tour saute de l'autre côté. Comme ça, le roi est à l'abri !",
    en: 'Second trick: castling! The king takes two steps toward the rook, and the rook jumps to the other side. Now the king is safe!',
  },
  castle_game: {
    it: "Ora fai tu l'arrocco! Tocca il re, poi la luce verde più lontana.",
    fr: 'À toi de roquer ! Touche le roi, puis la lumière verte la plus loin.',
    en: 'Now you castle! Tap the king, then the green light farthest away.',
  },
  castle_yes: {
    it: 'Perfetto! Il re è al sicuro nel suo castello!',
    fr: "Parfait ! Le roi est à l'abri dans son château !",
    en: 'Perfect! The king is safe in his castle!',
  },
  castle_no: {
    it: "Quasi! Per l'arrocco il re fa due passi verso la torre. Riproviamo!",
    fr: 'Presque ! Pour roquer, le roi fait deux pas vers la tour. On réessaie !',
    en: "Almost! To castle, the king takes two steps toward the rook. Let's try again!",
  },
  pickPiece: {
    it: 'Prima tocca uno dei tuoi robot!',
    fr: "Touche d'abord un de tes robots !",
    en: 'First tap one of your robots!',
  },

  // ---------- Checkmate planet ----------
  check_intro: {
    it: 'Questo è il re cattivo! Quando un tuo robot può mangiare il re, si dice: Scacco!',
    fr: 'Voici le méchant roi ! Quand un de tes robots peut manger le roi, on dit : Échec !',
    en: 'This is the bad king! When one of your robots could capture the king, we say: Check!',
  },
  check_demo: {
    it: 'Guarda: la torre va in fondo e attacca il re. Scacco!',
    fr: 'Regarde : la tour va au bout et attaque le roi. Échec !',
    en: 'Look: the rook goes to the end and attacks the king. Check!',
  },
  check_game1: {
    it: 'Tocca a te! Dai scacco al re cattivo con la torre!',
    fr: 'À toi ! Fais échec au méchant roi avec la tour !',
    en: 'Your turn! Put the bad king in check with the rook!',
  },
  check_game2: {
    it: 'Ora dai scacco con il cavallo! Ricorda il salto a L.',
    fr: 'Maintenant, fais échec avec le cavalier ! Souviens-toi du saut en L.',
    en: 'Now give check with the knight! Remember the L jump.',
  },
  check_yes: {
    it: ['Scacco! {Bravissimo|Bravissima}!', 'Scacco! Il re ha paura!'],
    fr: ['Échec ! Bravo !', 'Échec ! Le roi a peur !'],
    en: ['Check! Well done!', 'Check! The king is scared!'],
  },
  check_no: {
    it: 'Mmm, così il re non è sotto scacco. Riprova!',
    fr: "Hmm, comme ça le roi n'est pas en échec. Réessaie !",
    en: "Hmm, that's not check. Try again!",
  },
  mate_demo: {
    it: 'Se il re è sotto scacco e non può scappare da nessuna parte, è Scacco Matto! E hai vinto la partita!',
    fr: "Si le roi est en échec et ne peut aller nulle part, c'est Échec et Mat ! Et tu as gagné la partie !",
    en: "If the king is in check and can't escape anywhere, it's Checkmate! And you win the game!",
  },
  mate_game1: {
    it: 'Trova lo scacco matto con una mossa sola!',
    fr: "Trouve l'échec et mat en un seul coup !",
    en: 'Find checkmate in just one move!',
  },
  mate_game2: {
    it: 'Ultima sfida! Scacco matto con la regina. Il tuo re la aiuta!',
    fr: 'Dernier défi ! Échec et mat avec la dame. Ton roi l\'aide !',
    en: 'Last challenge! Checkmate with the queen. Your king helps her!',
  },
  mate_yes: {
    it: 'Scacco matto! Hai vinto, {name}! {Che campione|Che campionessa}!',
    fr: 'Échec et mat ! Tu as gagné, {name} ! {Quel champion|Quelle championne} !',
    en: "Checkmate! You won, {name}! You're a champion!",
  },
  mate_almost: {
    it: 'È scacco, ma il re può ancora scappare! Riprova.',
    fr: "C'est échec, mais le roi peut encore s'échapper ! Réessaie.",
    en: "That's check, but the king can still escape! Try again.",
  },
  mate_no: {
    it: 'Non è scacco matto. Pensaci ancora e riprova!',
    fr: "Ce n'est pas échec et mat. Réfléchis encore et réessaie !",
    en: "That's not checkmate. Think again and try once more!",
  },
  allDone: {
    it: 'Incredibile, {name}! Hai finito tutti i pianeti e il tuo robot è completo! Ora sai giocare a scacchi!',
    fr: 'Incroyable, {name} ! Tu as fini toutes les planètes et ton robot est complet ! Maintenant tu sais jouer aux échecs !',
    en: 'Amazing, {name}! You finished every planet and your robot is complete! Now you know how to play chess!',
  },

  // ---------- Chip, the robot dog ----------
  lessonDoneDog: {
    it: 'Evviva! Ecco un pezzo di Chip, il cane robot migliore amico di Bib!',
    fr: 'Hourra ! Voici une pièce de Chip, le chien robot meilleur ami de Bib !',
    en: "Hooray! Here's a part of Chip, the robot dog and Bib's best friend!",
  },
  dog_complete: {
    it: 'Chip è completo! Bau bau bip! Ora Chip gioca sempre con te, {name}!',
    fr: 'Chip est complet ! Ouaf ouaf bip ! Maintenant Chip joue toujours avec toi, {name} !',
    en: 'Chip is complete! Woof woof beep! Now Chip will always play with you, {name}!',
  },
  dog_tap: {
    it: ['Bau bau bip!', 'Chip ti vuole bene!', 'Questo è Chip, il mio cane robot!'],
    fr: ['Ouaf ouaf bip !', "Chip t'aime bien !", 'Voici Chip, mon chien robot !'],
    en: ['Woof woof beep!', 'Chip loves you!', 'This is Chip, my robot dog!'],
  },
  dog_empty: {
    it: 'Qui vivrà Chip, il mio cane robot. Trova i suoi pezzi sui nuovi pianeti!',
    fr: 'Ici vivra Chip, mon chien robot. Trouve ses pièces sur les nouvelles planètes !',
    en: 'Chip, my robot dog, will live here. Find his parts on the new planets!',
  },

  // ---------- Protect your robot ----------
  planet_protect: { it: 'Il pianeta dello scudo', fr: 'La planète du bouclier', en: 'The shield planet' },
  protect_intro: {
    it: 'Pianeta dello scudo! Quando un robot cattivo minaccia un tuo robot, devi salvarlo!',
    fr: 'Planète du bouclier ! Quand un méchant robot menace un de tes robots, tu dois le sauver !',
    en: 'Shield planet! When a bad robot threatens one of your robots, you have to save it!',
  },
  protect_demo: {
    it: 'Il robot che lampeggia di rosso è in pericolo. Spostalo dove il robot cattivo non arriva: le case a righe rosse sono pericolose!',
    fr: "Le robot qui clignote en rouge est en danger. Déplace-le là où le méchant robot n'arrive pas : les cases rayées rouges sont dangereuses !",
    en: "The robot flashing red is in danger. Move it where the bad robot can't reach: the red striped squares are dangerous!",
  },
  protect_away: {
    it: 'Salva il robot in pericolo! Portalo su una casa sicura.',
    fr: 'Sauve le robot en danger ! Emmène-le sur une case sûre.',
    en: 'Save the robot in danger! Take it to a safe square.',
  },
  protect_eat: {
    it: 'Il robot in pericolo può anche mangiare chi lo attacca! Salvalo!',
    fr: "Le robot en danger peut aussi manger celui qui l'attaque ! Sauve-le !",
    en: 'The robot in danger can also capture the attacker! Save it!',
  },
  protect_friend: {
    it: 'Il pedone non può scappare. Chiama un amico: sposta un tuo robot così protegge il pedone!',
    fr: "Le pion ne peut pas s'enfuir. Appelle un ami : déplace un de tes robots pour protéger le pion !",
    en: "The pawn can't run away. Call a friend: move one of your robots so it protects the pawn!",
  },
  protect_choose: {
    it: 'Attenzione, ci sono tanti robot cattivi! Trova una casa davvero sicura.',
    fr: 'Attention, il y a beaucoup de méchants robots ! Trouve une case vraiment sûre.',
    en: 'Careful, there are lots of bad robots! Find a really safe square.',
  },
  protect_yes: {
    it: ['Salvo! Il tuo robot è al sicuro, {name}!', 'Scudo attivato! {Bravissimo|Bravissima}!'],
    fr: ['Sauvé ! Ton robot est en sécurité, {name} !', 'Bouclier activé ! Bravo !'],
    en: ['Saved! Your robot is safe, {name}!', 'Shield on! Well done!'],
  },
  protect_no: {
    it: 'Oh no, così il robot cattivo lo può ancora mangiare! Riprova.',
    fr: 'Oh non, comme ça le méchant robot peut encore le manger ! Réessaie.',
    en: 'Oh no, the bad robot can still capture it like that! Try again.',
  },

  // ---------- Robot coins (piece values) ----------
  planet_values: { it: 'Il pianeta delle monete', fr: 'La planète des pièces d\'or', en: 'The coin planet' },
  value_intro: {
    it: 'Ogni robot vale delle monete! Più monete vale, più è prezioso. Guarda le monete sui robot!',
    fr: "Chaque robot vaut des pièces d'or ! Plus il vaut de pièces, plus il est précieux. Regarde les pièces sur les robots !",
    en: 'Every robot is worth coins! The more coins, the more precious it is. Look at the coins on the robots!',
  },
  value_small: {
    it: "Il pedone vale 1 moneta. Il cavallo e l'alfiere valgono 3 monete ciascuno.",
    fr: 'Le pion vaut 1 pièce. Le cavalier et le fou valent 3 pièces chacun.',
    en: 'The pawn is worth 1 coin. The knight and the bishop are worth 3 coins each.',
  },
  value_big: {
    it: 'La torre vale 5 monete. E la regina, la più forte, vale ben 9 monete!',
    fr: 'La tour vaut 5 pièces. Et la dame, la plus forte, vaut 9 pièces !',
    en: 'The rook is worth 5 coins. And the queen, the strongest, is worth 9 coins!',
  },
  value_king: {
    it: 'E il re? Il re non ha prezzo: è il tesoro più importante di tutti!',
    fr: "Et le roi ? Le roi n'a pas de prix : c'est le trésor le plus important de tous !",
    en: "And the king? The king is priceless: he's the most important treasure of all!",
  },
  value_game: {
    it: 'Puoi mangiare più robot. Scegli quello che vale più monete!',
    fr: 'Tu peux manger plusieurs robots. Choisis celui qui vaut le plus de pièces !',
    en: 'You can capture several robots. Pick the one worth the most coins!',
  },
  value_trade: {
    it: '{Attento|Attenta}! Se un robot cattivo è protetto, dopo che lo mangi ti mangiano. Non dare la regina da 9 monete per un pedone da 1!',
    fr: "Attention ! Si un méchant robot est protégé, après l'avoir mangé, on te mange. Ne donne pas ta dame de 9 pièces pour un pion de 1 !",
    en: "Careful! If a bad robot is protected, after you capture it, they capture you back. Don't give your 9-coin queen for a 1-coin pawn!",
  },
  value_trade_game: {
    it: "Fai l'affare migliore! Conta le monete che vinci e quelle che perdi.",
    fr: 'Fais la meilleure affaire ! Compte les pièces que tu gagnes et celles que tu perds.',
    en: 'Make the best deal! Count the coins you win and the coins you lose.',
  },
  value_yes: {
    it: ['Affare fatto! Hai preso il tesoro più grande!', 'Che affare! {Bravissimo|Bravissima}!'],
    fr: ['Bonne affaire ! Tu as pris le plus gros trésor !', 'Quelle affaire ! Bravo !'],
    en: ['Great deal! You took the biggest treasure!', 'What a deal! Well done!'],
  },
  value_no: {
    it: "Mmm, c'era un affare migliore! Conta le monete e riprova.",
    fr: 'Hmm, il y avait une meilleure affaire ! Compte les pièces et réessaie.',
    en: 'Hmm, there was a better deal! Count the coins and try again.',
  },

  // ---------- Golden opening rules ----------
  planet_opening: { it: 'Il pianeta della partenza', fr: 'La planète du départ', en: 'The starting planet' },
  open_intro: {
    it: "Pianeta della partenza! All'inizio della partita ci sono tre regole d'oro. Impariamole!",
    fr: "Planète du départ ! Au début de la partie, il y a trois règles d'or. Apprenons-les !",
    en: "Starting planet! At the start of a game there are three golden rules. Let's learn them!",
  },
  open_center: {
    it: 'Regola uno: muovi i pedoni del centro! Così i tuoi robot hanno spazio per uscire.',
    fr: 'Règle un : avance les pions du centre ! Comme ça, tes robots ont de la place pour sortir.',
    en: 'Rule one: move the middle pawns! That gives your robots room to come out.',
  },
  open_center_game: {
    it: 'Tocca a te! Muovi un pedone del centro.',
    fr: 'À toi ! Avance un pion du centre.',
    en: 'Your turn! Move a middle pawn.',
  },
  open_knights: {
    it: 'Regola due: fai uscire i cavalli e gli alfieri dalla loro casetta, verso il centro!',
    fr: 'Règle deux : fais sortir les cavaliers et les fous de leur maison, vers le centre !',
    en: 'Rule two: bring the knights and bishops out of their home, toward the middle!',
  },
  open_knights_game: {
    it: 'Fai uscire un cavallo o un alfiere!',
    fr: 'Fais sortir un cavalier ou un fou !',
    en: 'Bring out a knight or a bishop!',
  },
  open_castle: {
    it: "Regola tre: fai presto l'arrocco, così il re è al sicuro nel suo castello!",
    fr: "Règle trois : roque vite, comme ça le roi est à l'abri dans son château !",
    en: 'Rule three: castle early, so the king is safe in his castle!',
  },
  open_castle_game: {
    it: "Ora metti il re al sicuro: fai l'arrocco!",
    fr: "Maintenant, mets le roi à l'abri : fais le roque !",
    en: 'Now put the king somewhere safe: castle!',
  },
  open_quiz: {
    it: "Quiz! Scegli una buona mossa che segue le regole d'oro.",
    fr: "Quiz ! Choisis un bon coup qui suit les règles d'or.",
    en: 'Quiz! Choose a good move that follows the golden rules.',
  },
  open_yes: {
    it: ['Mossa da {campione|campionessa}!', "Perfetto, regola d'oro rispettata!"],
    fr: ['Un coup de {champion|championne} !', "Parfait, règle d'or respectée !"],
    en: ["A champion's move!", 'Perfect, golden rule followed!'],
  },
  open_no: {
    it: "Mmm, questa non segue le regole d'oro: pedoni del centro, cavalli e alfieri fuori, arrocco. Riprova!",
    fr: "Hmm, ce coup ne suit pas les règles d'or : pions du centre, cavaliers et fous dehors, roque. Réessaie !",
    en: "Hmm, that doesn't follow the golden rules: middle pawns, knights and bishops out, castle. Try again!",
  },

  // ---------- Forks ----------
  planet_fork: { it: 'Il pianeta della forchetta', fr: 'La planète de la fourchette', en: 'The fork planet' },
  fork_intro: {
    it: 'Pianeta della forchetta! Una forchetta è quando un tuo robot attacca due robot cattivi insieme.',
    fr: "Planète de la fourchette ! Une fourchette, c'est quand ton robot attaque deux méchants robots en même temps.",
    en: 'Fork planet! A fork is when one of your robots attacks two bad robots at the same time.',
  },
  fork_demo: {
    it: 'Guarda: il cavallo salta e attacca il re e la regina! Il re deve scappare... e il cavallo mangia la regina!',
    fr: 'Regarde : le cavalier saute et attaque le roi et la dame ! Le roi doit fuir... et le cavalier mange la dame !',
    en: 'Look: the knight jumps and attacks the king and the queen! The king has to run... and the knight captures the queen!',
  },
  fork_game: {
    it: 'Trova la forchetta! Con una mossa attacca due robot cattivi.',
    fr: 'Trouve la fourchette ! En un coup, attaque deux méchants robots.',
    en: 'Find the fork! In one move, attack two bad robots.',
  },
  fork_queen: {
    it: 'Anche la regina sa fare la forchetta! Attacca due robot insieme.',
    fr: 'La dame aussi sait faire la fourchette ! Attaque deux robots en même temps.',
    en: 'The queen can fork too! Attack two robots at once.',
  },
  fork_pawn: {
    it: 'Perfino il piccolo pedone sa fare la forchetta!',
    fr: 'Même le petit pion sait faire la fourchette !',
    en: 'Even the little pawn can fork!',
  },
  fork_yes: {
    it: ['Forchetta! Due robot in pericolo!', 'Che forchetta! {Bravissimo|Bravissima}!'],
    fr: ['Fourchette ! Deux robots en danger !', 'Quelle fourchette ! Bravo !'],
    en: ['Fork! Two robots in danger!', 'What a fork! Well done!'],
  },
  fork_no: {
    it: 'Mmm, così non attacchi due robot insieme. Cerca la forchetta!',
    fr: "Hmm, comme ça tu n'attaques pas deux robots à la fois. Cherche la fourchette !",
    en: "Hmm, that doesn't attack two robots at once. Look for the fork!",
  },

  // ---------- En passant ----------
  planet_passant: { it: 'Il pianeta del fantasma', fr: 'La planète du fantôme', en: 'The ghost planet' },
  passant_intro: {
    it: 'Pianeta del fantasma! Ti insegno una mossa segreta del pedone: la presa al varco, en passant!',
    fr: 'Planète du fantôme ! Je t\'apprends un coup secret du pion : la prise en passant !',
    en: "Ghost planet! I'll teach you a secret pawn move: en passant!",
  },
  passant_demo: {
    it: 'Il pedone cattivo fa due passi e si mette accanto al tuo. Ma il tuo pedone lo può mangiare lo stesso, andando in diagonale dietro di lui!',
    fr: 'Le méchant pion avance de deux pas et se met à côté du tien. Mais ton pion peut quand même le manger, en allant en diagonale derrière lui !',
    en: 'The bad pawn takes two steps and lands next to yours. But your pawn can still capture it, by moving diagonally behind it!',
  },
  passant_rule: {
    it: '{Attento|Attenta}: si può fare solo subito, alla mossa dopo! Poi la magia sparisce.',
    fr: 'Attention : on peut le faire seulement tout de suite, au coup suivant ! Après, la magie disparaît.',
    en: 'Careful: you can only do it right away, on the very next move! After that the magic is gone.',
  },
  passant_game: {
    it: 'Il pedone cattivo ha appena fatto due passi. Mangialo en passant!',
    fr: 'Le méchant pion vient d\'avancer de deux pas. Mange-le en passant !',
    en: 'The bad pawn just took two steps. Capture it en passant!',
  },
  passant_choose: {
    it: 'Quale pedone ha il bersaglio? Mangialo con la mossa segreta!',
    fr: 'Quel pion a la cible ? Mange-le avec le coup secret !',
    en: 'Which pawn has the target? Capture it with the secret move!',
  },
  passant_two: {
    it: 'Due dei tuoi pedoni possono farlo! Scegline uno.',
    fr: 'Deux de tes pions peuvent le faire ! Choisis-en un.',
    en: 'Two of your pawns can do it! Pick one.',
  },

  // ---------- Games against Bib ----------
  game_pick: {
    it: 'Giochiamo una vera partita! Scegli quanto sono forte: dormiglione, normale o furbissimo. Oppure gioca con papà!',
    fr: 'Jouons une vraie partie ! Choisis ma force : endormi, normal ou super malin. Ou bien joue avec papa !',
    en: "Let's play a real game! Choose how strong I am: sleepy, normal or super clever. Or play with Daddy!",
  },
  duo_start: {
    it: "Partita con papà, {name}! I robot bianchi cominciano. Passatevi il telefono a ogni mossa: io faccio l'arbitro!",
    fr: "Partie avec papa, {name} ! Les robots blancs commencent. Passez-vous le téléphone à chaque coup : moi, je suis l'arbitre !",
    en: "Game with Daddy, {name}! The white robots go first. Pass the phone after every move: I'll be the referee!",
  },
  duo_resume: {
    it: 'Continuiamo la partita con papà!',
    fr: 'On continue la partie avec papa !',
    en: "Let's continue the game with Daddy!",
  },
  duo_turn_w: {
    it: 'Tocca ai robot bianchi!',
    fr: 'Au tour des robots blancs !',
    en: "White robots' turn!",
  },
  duo_turn_b: {
    it: 'Tocca ai robot neri!',
    fr: 'Au tour des robots noirs !',
    en: "Black robots' turn!",
  },
  duo_check: {
    it: 'Scacco! Attenzione, salva il re!',
    fr: 'Échec ! Attention, sauve le roi !',
    en: 'Check! Careful, save the king!',
  },
  duo_capture: {
    it: ['Gnam! Robot mangiato!', 'Che mossa!', 'Bip bip, preso!'],
    fr: ['Miam ! Robot mangé !', 'Quel coup !', 'Bip bip, attrapé !'],
    en: ['Yum! Robot captured!', 'What a move!', 'Beep beep, got it!'],
  },
  duo_win_white: {
    it: 'Scacco matto! Vincono i robot bianchi! Bravissimi tutti e due!',
    fr: 'Échec et mat ! Les robots blancs gagnent ! Bravo à tous les deux !',
    en: 'Checkmate! The white robots win! Well played, both of you!',
  },
  duo_win_black: {
    it: 'Scacco matto! Vincono i robot neri! Bravissimi tutti e due!',
    fr: 'Échec et mat ! Les robots noirs gagnent ! Bravo à tous les deux !',
    en: 'Checkmate! The black robots win! Well played, both of you!',
  },
  game_pick_resume: {
    it: 'Tocca la freccia per continuare la nostra partita, o scegli una partita nuova!',
    fr: 'Touche la flèche pour continuer notre partie, ou choisis une nouvelle partie !',
    en: 'Tap the arrow to continue our game, or pick a new one!',
  },
  game_start: {
    it: 'Partita! Tu hai i robot bianchi e cominci tu. Buona fortuna, {name}!',
    fr: "C'est parti ! Tu as les robots blancs et tu commences. Bonne chance, {name} !",
    en: 'Game on! You have the white robots and you go first. Good luck, {name}!',
  },
  game_resume: {
    it: 'Continuiamo la partita! Tocca a te.',
    fr: 'On continue la partie ! À toi de jouer.',
    en: "Let's continue our game! Your turn.",
  },
  kid_capture: {
    it: ['Ahi! Mi hai mangiato un robot!', 'Uffa! Bella mossa!', 'Oh no, il mio robot!'],
    fr: ['Aïe ! Tu as mangé un de mes robots !', 'Zut ! Joli coup !', 'Oh non, mon robot !'],
    en: ['Ouch! You captured one of my robots!', 'Oh no! Nice move!', 'Hey, my robot!'],
  },
  kid_check: {
    it: ['Oh no, scacco al mio re!', 'Scacco! Devo salvare il mio re!'],
    fr: ['Oh non, échec à mon roi !', 'Échec ! Je dois sauver mon roi !'],
    en: ['Oh no, check on my king!', 'Check! I have to save my king!'],
  },
  bib_capture: {
    it: ['Gnam! Ho mangiato un tuo robot!', 'Bip bip, preso!'],
    fr: ['Miam ! J\'ai mangé un de tes robots !', 'Bip bip, attrapé !'],
    en: ['Yum! I captured one of your robots!', 'Beep beep, got it!'],
  },
  bib_check: {
    it: 'Scacco! {Attento|Attenta}, salva il tuo re!',
    fr: 'Échec ! Attention, sauve ton roi !',
    en: 'Check! Careful, save your king!',
  },
  bib_promo: {
    it: 'Il mio pedone è diventato una regina!',
    fr: 'Mon pion est devenu une dame !',
    en: 'My pawn became a queen!',
  },
  game_in_check: {
    it: 'Il tuo re è sotto scacco! Prima devi salvarlo.',
    fr: "Ton roi est en échec ! D'abord, tu dois le sauver.",
    en: 'Your king is in check! You have to save him first.',
  },
  game_protect_king: {
    it: 'Non puoi: se muovi questo robot, il tuo re resta in pericolo!',
    fr: 'Impossible : si tu bouges ce robot, ton roi sera en danger !',
    en: "You can't: if you move this robot, your king would be in danger!",
  },
  game_hint: {
    it: 'Psst! Prova questa mossa.',
    fr: 'Psst ! Essaie ce coup.',
    en: 'Psst! Try this move.',
  },
  game_undo: {
    it: 'Ok, torniamo indietro! Riprova.',
    fr: "D'accord, on revient en arrière ! Réessaie.",
    en: "Okay, let's go back! Try again.",
  },
  game_win: {
    it: 'Scacco matto! Hai vinto tu, {name}! {Che campione|Che campionessa} di scacchi!',
    fr: 'Échec et mat ! Tu as gagné, {name} ! {Quel champion|Quelle championne} des échecs !',
    en: 'Checkmate! You won, {name}! You are a chess champion!',
  },
  game_lose: {
    it: 'Scacco matto! Questa volta ho vinto io. Ma la prossima volta vinci tu, {name}! Vuoi la rivincita?',
    fr: "Échec et mat ! Cette fois j'ai gagné. Mais la prochaine fois, c'est toi qui gagnes, {name} ! Une revanche ?",
    en: 'Checkmate! This time I won. But next time you will win, {name}! Rematch?',
  },
  game_stalemate: {
    it: 'Stallo! Il re non è sotto scacco ma non può muoversi. È patta: nessuno vince!',
    fr: "Pat ! Le roi n'est pas en échec mais ne peut pas bouger. Match nul : personne ne gagne !",
    en: "Stalemate! The king isn't in check but can't move. It's a draw: nobody wins!",
  },
  game_draw: {
    it: 'Patta! Nessuno può più vincere. Bella partita!',
    fr: 'Match nul ! Personne ne peut plus gagner. Belle partie !',
    en: "It's a draw! Nobody can win anymore. Good game!",
  },

  // ---------- Parent area (read by adults) ----------
  p_title: { it: 'Area genitori', fr: 'Espace parents', en: 'Parent area' },
  p_hold: { it: 'Tieni premuto per aprire', fr: 'Maintiens appuyé pour ouvrir', en: 'Press and hold to open' },
  p_lang: { it: 'Lingua', fr: 'Langue', en: 'Language' },
  p_style: { it: 'Stile dei pezzi', fr: 'Style des pièces', en: 'Piece style' },
  p_robot: { it: 'Robot', fr: 'Robots', en: 'Robot' },
  p_classic: { it: 'Classici', fr: 'Classiques', en: 'Classic' },
  p_voice: { it: 'Voce di Bib', fr: 'Voix de Bib', en: "Bib's voice" },
  p_rate: { it: 'Velocità', fr: 'Vitesse', en: 'Speed' },
  p_pitch: { it: 'Tono', fr: 'Hauteur', en: 'Pitch' },
  p_test: { it: 'Prova la voce', fr: 'Tester la voix', en: 'Test voice' },
  p_sfx: { it: 'Effetti sonori', fr: 'Effets sonores', en: 'Sound effects' },
  p_text: { it: 'Mostra il testo nel fumetto', fr: 'Afficher le texte dans la bulle', en: 'Show text in speech bubble' },
  p_on: { it: 'Sì', fr: 'Oui', en: 'On' },
  p_off: { it: 'No', fr: 'Non', en: 'Off' },
  p_progress: { it: 'Progressi', fr: 'Progrès', en: 'Progress' },
  p_summary: {
    it: '{planets} pianeti finiti · {stars} stelle · {parts} pezzi del robot · {wins} partite vinte contro Bib',
    fr: '{planets} planètes finies · {stars} étoiles · {parts} pièces du robot · {wins} parties gagnées contre Bib',
    en: '{planets} planets finished · {stars} stars · {parts} robot parts · {wins} games won against Bib',
  },
  p_backup: { it: 'Salva e carica i dati (backup)', fr: 'Sauvegarder et charger les données', en: 'Save and load data (backup)' },
  p_backupHelp: {
    it: 'Salva tutto in un file: nome, bambino/bambina, pianeti e stelle, robot e Chip, partite e punteggi, impostazioni. Per ripristinare (anche su un altro telefono) usa "Importa da file".',
    fr: "Sauvegarde tout dans un fichier : prénom, garçon/fille, planètes et étoiles, robot et Chip, parties et scores, réglages. Pour restaurer (même sur un autre téléphone), utilise « Importer un fichier ».",
    en: 'Saves everything to a file: name, boy/girl, planets and stars, robot and Chip, games and scores, settings. To restore it (even on another phone), use "Import from file".',
  },
  p_download: { it: 'Scarica file', fr: 'Télécharger le fichier', en: 'Download file' },
  p_share: { it: 'Condividi…', fr: 'Partager…', en: 'Share…' },
  p_import: { it: 'Importa da file', fr: 'Importer un fichier', en: 'Import from file' },
  p_undo: { it: 'Annulla ultima importazione', fr: 'Annuler la dernière importation', en: 'Undo last import' },
  p_lastBackup: { it: 'Ultimo backup: {date}', fr: 'Dernière sauvegarde : {date}', en: 'Last backup: {date}' },
  p_never: { it: 'mai', fr: 'jamais', en: 'never' },
  p_remind: {
    it: 'È passato più di un mese dall\'ultimo backup.',
    fr: 'La dernière sauvegarde date de plus d\'un mois.',
    en: 'It has been over a month since the last backup.',
  },
  p_importConfirm: {
    it: 'Giocatore: {player}\nContiene: {summary}.\nSalvato il {date}.\n\nSostituire i dati attuali? (Potrai annullare.)',
    fr: 'Joueur : {player}\nContient : {summary}.\nEnregistré le {date}.\n\nRemplacer les données actuelles ? (Tu pourras annuler.)',
    en: 'Player: {player}\nContains: {summary}.\nSaved on {date}.\n\nReplace the current data? (You can undo.)',
  },
  p_importOk: { it: 'Dati importati!', fr: 'Données importées !', en: 'Data imported!' },
  p_undoOk: { it: 'Importazione annullata.', fr: 'Importation annulée.', en: 'Import undone.' },
  p_err_json: { it: 'Il file non è leggibile.', fr: 'Le fichier est illisible.', en: 'The file cannot be read.' },
  p_err_notBib: { it: 'Questo non è un backup di Bib.', fr: "Ce n'est pas une sauvegarde de Bib.", en: 'This is not a Bib backup.' },
  p_err_newer: {
    it: 'Il backup viene da una versione più nuova dell\'app. Aggiorna l\'app e riprova.',
    fr: "La sauvegarde vient d'une version plus récente. Mets l'app à jour et réessaie.",
    en: 'The backup is from a newer app version. Update the app and try again.',
  },
  p_shareUnsupported: {
    it: 'Questo browser non può condividere file. Usa "Scarica file".',
    fr: 'Ce navigateur ne peut pas partager de fichiers. Utilise « Télécharger le fichier ».',
    en: 'This browser cannot share files. Use "Download file".',
  },
  p_other: { it: 'Altro', fr: 'Autre', en: 'Other' },
  p_unlockAll: { it: 'Sblocca tutti i pianeti', fr: 'Débloquer toutes les planètes', en: 'Unlock all planets' },
  p_reset: { it: 'Cancella tutti i progressi', fr: 'Effacer tous les progrès', en: 'Erase all progress' },
  p_resetConfirm: {
    it: 'Cancellare tutti i progressi? Consiglio: fai prima un backup.',
    fr: "Effacer tous les progrès ? Conseil : fais d'abord une sauvegarde.",
    en: 'Erase all progress? Tip: make a backup first.',
  },
  p_yes: { it: 'Sì', fr: 'Oui', en: 'Yes' },
  p_no: { it: 'No', fr: 'Non', en: 'No' },
  p_ok: { it: 'OK', fr: 'OK', en: 'OK' },
  p_close: { it: 'Chiudi', fr: 'Fermer', en: 'Close' },
  p_noVoice: {
    it: 'Attenzione: questo dispositivo non ha una voce in questa lingua. Bib userà la voce predefinita.',
    fr: "Attention : cet appareil n'a pas de voix dans cette langue. Bib utilisera la voix par défaut.",
    en: 'Note: this device has no voice for this language. Bib will use the default voice.',
  },
};

export function lang() { return getState().settings.lang; }

export function speechLang() {
  return (LANGS.find((l) => l.id === lang()) || LANGS[0]).speech;
}

// t('key') → string (random pick if array, or the one at `index`). vars: { x: value } replaces {x}.
export function t(key, vars, index) {
  const entry = T[key];
  if (!entry) return key;
  let v = entry[lang()] ?? entry.it;
  if (Array.isArray(v)) v = v[index ?? Math.floor(Math.random() * v.length)] ?? v[0];
  if (vars) for (const [k, val] of Object.entries(vars)) v = v.replaceAll(`{${k}}`, val);
  // {kid}: the name, or "this boy / this girl" when there is no name.
  if (v.includes('{kid}')) {
    const kid = { it: '{questo bambino|questa bambina}', fr: '{ce garçon|cette fille}', en: '{this boy|this girl}' }[lang()];
    v = v.replaceAll('{kid}', playerName() || kid);
  }
  // Boy/girl forms: "{Bravissimo|Bravissima}" → first for a boy (and when not set), second for a girl.
  const girl = getState().settings.gender === 'f';
  v = v.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, boy, girlForm) => (girl ? girlForm : boy));
  // The child's name: "Bravo, {name}!" → "Bravo, Leo!", or "Bravo!" when no name is set.
  const name = playerName();
  if (name) return v.replaceAll('{name}', name);
  // No name: "{name}, stop it!" → "Stop it!"; "Bravo, {name}!" → "Bravo!"
  return v
    .replace(/^\{name\}\s*,\s*(\p{L})/u, (_, ch) => ch.toLocaleUpperCase())
    .replace(/,?\s*\{name\}/g, '');
}

// How many variants a sentence has (for picking without repeats).
export function variantCount(key) {
  const v = T[key]?.[lang()] ?? T[key]?.it;
  return Array.isArray(v) ? v.length : 1;
}

export function playerName() {
  return (getState().settings.playerName || '').trim();
}

// Keeps a typed name tidy: letters, spaces, apostrophes and hyphens; max 20 characters; capitalized.
export function cleanName(raw) {
  return String(raw || '')
    .replace(/[^\p{L}\p{M}' -]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 20)
    .replace(/(^|[\s'-])(\p{L})/gu, (_, sep, ch) => sep + ch.toLocaleUpperCase()); // "leo" → "Leo"
}
