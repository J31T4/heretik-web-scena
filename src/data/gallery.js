// Fotky galerie — jediný zdroj pravdy (ScenaGallery, počet fotek v hlavičce /galerie).
// Texty `alt` ({ cs, en }) slouží jen čtečkám obrazovky — v galerii se nikde nezobrazují.
export const images = [
  { src: 'gallery-1', alt: { cs: 'Tábořiště s dobovými stany, stolem a vybavením', en: 'Encampment with period tents, a table and gear' }, area: 'g1', w: 1400, h: 666 },
  { src: 'gallery-2', alt: { cs: 'Stanové ležení s dřevěným nábytkem a nádobím', en: 'Tent camp with wooden furniture and tableware' }, area: 'g2', w: 1400, h: 915 },
  { src: 'gallery-21', alt: { cs: 'Usměvavý šermíř ve fialovém kabátě zkříží čepel se soupeřem', en: 'Smiling fencer in a purple coat crosses blades with an opponent' }, area: 'g3', w: 1400, h: 932 },
  { src: 'gallery-20', alt: { cs: 'Šermíř ve zlatozelené vestě s mečem u plotu hřiště', en: 'Fencer in a gold-green vest with a sword by a playground fence' }, area: 'g4', w: 1400, h: 932 },
  { src: 'gallery-5', alt: { cs: 'Dobové ležení se stanem a postavou v červeném kostýmu', en: 'Period camp with a tent and a figure in a red costume' }, area: 'g5', w: 1050, h: 1400 },
  { src: 'gallery-9', alt: { cs: 'Šermíři v kostýmech na trávníku před hradbou a stany', en: 'Fencers in costume on the lawn in front of a rampart and tents' }, area: 'g6', w: 1400, h: 646 },
  { src: 'gallery-11', alt: { cs: 'Skupinový souboj na trávníku, v pozadí stany a hradba', en: 'Group duel on the lawn, tents and a town wall in the background' }, area: 'g7', w: 1400, h: 646 },
  { src: 'gallery-23', alt: { cs: 'Dva šermíři v těsném souboji, jeden s mečem u země', en: 'Two fencers in a close duel, one with his sword near the ground' }, area: 'g8', w: 1400, h: 932 },
];

// Zbytek fotek ze sezóny 2026 — jen v rozšířené galerii na /galerie.
// `cols` × `rows` = velikost dlaždice v šestisloupcovém rytmu (dohromady bez děr).
export const extraImages = [
  { src: 'gallery-10', alt: { cs: 'Souboj dvojice šermířů před barevnými stany pod hradbou', en: 'A pair of fencers duelling in front of colourful tents below a town wall' }, cols: 4, rows: 2, w: 1400, h: 646 },
  { src: 'gallery-12', alt: { cs: 'Dva souboje najednou na nádvoří dobového ležení', en: 'Two duels at once in the courtyard of a period camp' }, cols: 2, rows: 1, w: 1400, h: 646 },
  { src: 'gallery-13', alt: { cs: 'Šermířské vystoupení před diváky na městském nádvoří', en: 'Fencing show in front of an audience in a town courtyard' }, cols: 2, rows: 1, w: 1400, h: 646 },
  { src: 'gallery-14', alt: { cs: 'Dva členové skupiny v dobových kostýmech před hradbou', en: 'Two members of the group in period costumes in front of a rampart' }, cols: 2, rows: 2, w: 646, h: 1400 },
  { src: 'gallery-16', alt: { cs: 'Šermíř v předklonu proti soupeři, v pozadí ležení a diváci', en: 'Fencer leaning forward against an opponent, camp and spectators behind' }, cols: 4, rows: 1, w: 1400, h: 646 },
  { src: 'gallery-17', alt: { cs: 'Dva šermíři se střetávají meči před stanem', en: 'Two fencers clashing swords in front of a tent' }, cols: 2, rows: 1, w: 1400, h: 646 },
  { src: 'gallery-18', alt: { cs: 'Šermíři v pohybu na trávníku, v pozadí barevný stan', en: 'Fencers in motion on the lawn, a colourful tent behind them' }, cols: 2, rows: 1, w: 1400, h: 646 },
  { src: 'gallery-19', alt: { cs: 'Večerní vystoupení na pódiu před publikem na náměstí', en: 'Evening performance on a stage in front of an audience on the square' }, cols: 3, rows: 2, w: 1400, h: 788 },
  { src: 'gallery-24', alt: { cs: 'Šermířka v černém a šermíř ve fialovém kabátě v dramatickém okamžiku souboje', en: 'Female fencer in black and a fencer in a purple coat at a dramatic moment of a duel' }, cols: 3, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-25', alt: { cs: 'Šermíř v akrobatickém pádu a soupeř s mečem v humorné scéně', en: 'Fencer in an acrobatic fall and an opponent with a sword in a comic scene' }, cols: 3, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-15', alt: { cs: 'Šermíř s rozpřaženýma rukama uprostřed hrané scény, za ním diváci', en: 'Fencer with outstretched arms in the middle of a staged scene, spectators behind him' }, cols: 4, rows: 2, w: 1400, h: 646 },
  { src: 'gallery-22', alt: { cs: 'Šermíř ve fialovém kabátě v předklonu s mečem v ruce', en: 'Fencer in a purple coat leaning forward with a sword in hand' }, cols: 2, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-26', alt: { cs: 'Dva šermíři v tuhém zápase zblízka', en: 'Two fencers in a tight grapple up close' }, cols: 2, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-27', alt: { cs: 'Šermíř v šedé vestě a soupeřka s mečem v souboji', en: 'Fencer in a grey vest and a female opponent with a sword in a duel' }, cols: 2, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-28', alt: { cs: 'Dva šermíři se střetávají v souboji s meči', en: 'Two fencers clashing in a sword duel' }, cols: 2, rows: 1, w: 1400, h: 932 },
  { src: 'gallery-29', alt: { cs: 'Šermíř ve fialovém kabátě a šermířka v bílé košili se střetávají meči', en: 'Fencer in a purple coat and a female fencer in a white shirt clash swords' }, cols: 2, rows: 1, w: 1400, h: 932 },
];

export const galleryCount = images.length + extraImages.length;
