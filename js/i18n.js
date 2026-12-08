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
    it: 'Ciao! Io sono Bib, il robot degli scacchi! Vuoi giocare con me?',
    fr: 'Salut ! Je suis Bib, le robot des échecs ! Tu veux jouer avec moi ?',
    en: "Hi! I'm Bib, the chess robot! Do you want to play with me?",
  },
  langChanged: {
    it: 'Parliamo italiano!',
    fr: 'On parle français !',
    en: "Let's speak English!",
  },
  map: {
    it: 'Scegli un pianeta! Su ogni pianeta vive un pezzo degli scacchi.',
    fr: 'Choisis une planète ! Sur chaque planète vit une pièce des échecs.',
    en: 'Pick a planet! A chess piece lives on each planet.',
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
    it: ['Bravo!', 'Fantastico!', 'Super!', 'Bip bip, che bravo!', 'Perfetto!'],
    fr: ['Bravo !', 'Fantastique !', 'Super !', 'Bip bip, bien joué !', 'Parfait !'],
    en: ['Great!', 'Fantastic!', 'Super!', 'Beep beep, well done!', 'Perfect!'],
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
    it: ['Ce l\'hai fatta!', 'Evviva! Ce l\'hai fatta!'],
    fr: ['Tu as réussi !', 'Hourra ! Tu as réussi !'],
    en: ['You did it!', 'Hooray! You did it!'],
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
    it: 'Evviva! Hai finito il pianeta! Ecco un pezzo nuovo per il tuo robot!',
    fr: 'Hourra ! Tu as fini la planète ! Voici une nouvelle pièce pour ton robot !',
    en: 'Hooray! You finished the planet! Here is a new part for your robot!',
  },
  lessonAgain: {
    it: 'Bravissimo! Hai finito di nuovo il pianeta!',
    fr: 'Bravo ! Tu as encore fini la planète !',
    en: 'Awesome! You finished the planet again!',
  },
  garage: {
    it: 'Questo è il tuo robot! Tocca un colore per dipingerlo.',
    fr: 'Voici ton robot ! Touche une couleur pour le peindre.',
    en: 'This is your robot! Tap a color to paint it.',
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
    it: ['Preso! Hai scelto il robot giusto!', 'Bersaglio colpito! Bravissimo!'],
    fr: ['Attrapé ! Tu as choisi le bon robot !', 'Cible touchée ! Bravo !'],
    en: ['Got it! You picked the right robot!', 'Bullseye! Well done!'],
  },
  hunt_no: {
    it: 'Non quello! Devi mangiare il robot con il bersaglio. Riprova!',
    fr: 'Pas celui-là ! Tu dois manger le robot avec la cible. Réessaie !',
    en: 'Not that one! You must capture the robot with the target. Try again!',
  },
  planet_hunt: { it: 'Il pianeta della caccia', fr: 'La planète de la chasse', en: 'The hunt planet' },

  // ---------- Surprise planet: promotion + castling ----------
  bonus_intro: {
    it: 'Benvenuto sul pianeta delle sorprese! Qui ti insegno due trucchi magici degli scacchi!',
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
    it: ['Scacco! Bravissimo!', 'Scacco! Il re ha paura!'],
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
    it: 'Scacco matto! Hai vinto! Sei un campione!',
    fr: 'Échec et mat ! Tu as gagné ! Tu es un champion !',
    en: "Checkmate! You won! You're a champion!",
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
    it: 'Incredibile! Hai finito tutti i pianeti e il tuo robot è completo! Ora sai giocare a scacchi!',
    fr: 'Incroyable ! Tu as fini toutes les planètes et ton robot est complet ! Maintenant tu sais jouer aux échecs !',
    en: 'Amazing! You finished every planet and your robot is complete! Now you know how to play chess!',
  },

  // ---------- Games against Bib ----------
  game_pick: {
    it: 'Giochiamo una vera partita! Scegli quanto sono forte: dormiglione, normale o furbissimo!',
    fr: 'Jouons une vraie partie ! Choisis ma force : endormi, normal ou super malin !',
    en: "Let's play a real game! Choose how strong I am: sleepy, normal or super clever!",
  },
  game_pick_resume: {
    it: 'Tocca la freccia per continuare la nostra partita, o scegli una partita nuova!',
    fr: 'Touche la flèche pour continuer notre partie, ou choisis une nouvelle partie !',
    en: 'Tap the arrow to continue our game, or pick a new one!',
  },
  game_start: {
    it: 'Partita! Tu hai i robot bianchi e cominci tu. Buona fortuna!',
    fr: "C'est parti ! Tu as les robots blancs et tu commences. Bonne chance !",
    en: 'Game on! You have the white robots and you go first. Good luck!',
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
    it: 'Scacco! Attento, salva il tuo re!',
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
    it: 'Scacco matto! Hai vinto tu! Sei un campione di scacchi!',
    fr: 'Échec et mat ! Tu as gagné ! Tu es un champion des échecs !',
    en: 'Checkmate! You won! You are a chess champion!',
  },
  game_lose: {
    it: 'Scacco matto! Questa volta ho vinto io. Ma la prossima volta vinci tu! Vuoi la rivincita?',
    fr: "Échec et mat ! Cette fois j'ai gagné. Mais la prochaine fois, c'est toi qui gagnes ! Une revanche ?",
    en: 'Checkmate! This time I won. But next time you will win! Rematch?',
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
  p_backup: { it: 'Backup (cambio dispositivo)', fr: 'Sauvegarde (changer d\'appareil)', en: 'Backup (move to another device)' },
  p_backupHelp: {
    it: 'Esporta tutti i dati in un file. Sul nuovo dispositivo apri Area genitori → Importa e scegli il file.',
    fr: 'Exporte toutes les données dans un fichier. Sur le nouvel appareil, ouvre Espace parents → Importer et choisis le fichier.',
    en: 'Export all data to a file. On the new device, open Parent area → Import and pick the file.',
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
    it: 'Questo file contiene: {summary}.\nSalvato il {date}.\n\nSostituire i dati attuali? (Potrai annullare.)',
    fr: 'Ce fichier contient : {summary}.\nEnregistré le {date}.\n\nRemplacer les données actuelles ? (Tu pourras annuler.)',
    en: 'This file contains: {summary}.\nSaved on {date}.\n\nReplace the current data? (You can undo.)',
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

// t('key') → string (random pick if array). vars: { name: value } replaces {name}.
export function t(key, vars) {
  const entry = T[key];
  if (!entry) return key;
  let v = entry[lang()] ?? entry.it;
  if (Array.isArray(v)) v = v[Math.floor(Math.random() * v.length)];
  if (vars) for (const [k, val] of Object.entries(vars)) v = v.replaceAll(`{${k}}`, val);
  return v;
}
