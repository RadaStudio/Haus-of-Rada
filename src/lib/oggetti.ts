// Storie di oggetti di design (Journal, serie Oggetti): storia, designer, marchio, dove compaiono,
// anatomia animata allo scorrimento e opportunità d'acquisto. Prezzi rilevati a dicembre 2026.
export type Link = { label: string; url: string };
export type Offerta = { n: string; nota: string; prezzo: string; url: string; dove: string };
export type Oggetto = {
  slug: string;
  cosa: string;        // che cos'è, in parole comuni
  fuoco: number;       // dove sta l'oggetto nella scena, da 0 a 1 (ritaglio su telefono)
  nome: string;
  sottotitolo: string;
  designer: string;
  marchio: string;
  anno: string;
  luogo: string;
  colore: string;      // accento della pagina
  fondo: string;       // colore di fondo dell'apertura
  inchiostro: string;  // colore del testo sull'apertura
  img?: string;        // foto prodotto scontornata
  inCasa: { img: string; didascalia: string; progetto: string; url: string };
  attacco: string;     // il primo paragrafo, grande
  scheda: [string, string][];
  capitoli: { k: string; titolo: string; testo: string[] }[];
  citazione?: { t: string; chi: string; url: string };
  linea: { a: string; t: string }[];
  anatomia: { titolo: string; testo: string; parti: string[]; soglie?: number[] };
  doveLoTrovi: { k: string; t: string; url?: string }[];
  colori: [string, string][];  // nome, colore
  originale: Offerta[];
  alternative: Offerta[];
  fonti: Link[];
  // nuovo racconto: oggetto 3D, manifesto con immagini, foto con licenza libera, varianti di colore
  hero?: string;                                   // immagine d'apertura scontornata (render 3D)
  seq?: number;                                    // fotogrammi della sequenza in /img/oggetti/smonta/<slug>/
  manifesto?: { t: string; img: string[] };       // frase con segnaposto [0], [1]… per le immagini
  foto?: { src: string; alt: string; credito: string; url?: string; licenza?: string }[];  // 0-1: fasce a tutta pagina, poi galleria
  varianti?: { n: string; hex: string; img: string }[];
};

const G = '/img/oggetti/';
const GL = '/progetti/green-life/';

export const OGGETTI: Oggetto[] = [
  {
    slug: 'ph-5',
    cosa: 'Lampada a sospensione',
    fuoco: 0.78,
    nome: 'PH 5',
    sottotitolo: 'La lampada che ha smesso di abbagliare',
    designer: 'Poul Henningsen',
    marchio: 'Louis Poulsen',
    anno: '1958',
    luogo: 'Copenaghen',
    colore: '#C8542B',
    fondo: '#F3E6D8',
    inchiostro: '#2A1A12',
    img: '/img/progetti/green-life/pezzi/ph5.webp',
    seq: 40,
    hero: '/img/oggetti/3d/ph-5/var/hues-of-orange-hero.webp',
    manifesto: { t: 'Una tazza, una ciotola e un piattino impilati, perché la luce arrivi sul tavolo e mai negli occhi.', img: [] },
    foto: [
      { src: '/img/oggetti/foto/ph-5/09.jpg', alt: 'Una PH 5 accesa: la luce esce dai bordi dei paralumi, la lampadina resta nascosta', credito: 'Richard Huber', url: 'https://commons.wikimedia.org/wiki/File:Louis_Poulsen_PH5_Poul_Hennigsen.jpg', licenza: 'CC BY-SA 3.0' },
      { src: '/img/oggetti/foto/ph-5/26.jpg', alt: 'Un ristorante di Copenaghen con le lampade di Henningsen, in una foto d’epoca', credito: 'Elfelt', url: 'https://commons.wikimedia.org/wiki/File:Restaurant_on_Sallingvej_in_Copenhagen.jpg', licenza: 'CC BY 2.5' },
      { src: '/img/oggetti/foto/ph-5/12.jpg', alt: 'Nel buio si accendono i paralumi, non la lampadina', credito: 'Islander61', url: 'https://commons.wikimedia.org/wiki/File:Louis_Poulsen_ph5_pendant_lamp.jpg', licenza: 'CC BY-SA 4.0' },
      { src: '/img/oggetti/foto/ph-5/21.jpg', alt: 'Vista da sotto: gli anelli schermano la sorgente', credito: 'Kristian Thøgersen', url: 'https://commons.wikimedia.org/wiki/File:PH_lamp_from_below.jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/ph-5/17.jpg', alt: 'Lo showroom Louis Poulsen a Copenaghen, con la famiglia del sistema a tre paralumi', credito: 'lglazier618', url: 'https://commons.wikimedia.org/wiki/File:PH_Lamps_at_Louis_Poulsen_Showroom.jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/ph-5/04.jpg', alt: 'Lampade PH al Designmuseum Danmark, Copenaghen', credito: 'JasonParis', url: 'https://commons.wikimedia.org/wiki/File:Designmuseum_Danmark_-_PH_lamp.jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/ph-5/11.jpg', alt: 'Una PH in una casa danese, all’imbrunire', credito: 'Johan Wessman / News Øresund', url: 'https://commons.wikimedia.org/wiki/File:Louis_Poulsen_PH_lampe_20140818_01_(14954198135).jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/ph-5/00.jpg', alt: 'Una PH in mostra al Nordiska museet di Stoccolma, accanto al disegno del principio dei paralumi', credito: 'Ray Swi-hymn', url: 'https://commons.wikimedia.org/wiki/File:20180623_Nordiska_6716_(48411272977).jpg', licenza: 'CC BY-SA 2.0' },
    ],

    varianti: [
      { n: 'Hues of Orange', hex: '#D7642F', img: '/img/oggetti/3d/ph-5/var/hues-of-orange.webp' },
      { n: 'Classic White', hex: '#E8E4DA', img: '/img/oggetti/3d/ph-5/var/classic-white.webp' },
      { n: 'Hues of Green', hex: '#6F8C5A', img: '/img/oggetti/3d/ph-5/var/hues-of-green.webp' },
      { n: 'Hues of Rose', hex: '#D9A3A0', img: '/img/oggetti/3d/ph-5/var/hues-of-rose.webp' },
      { n: 'Hues of Grey', hex: '#9A9A96', img: '/img/oggetti/3d/ph-5/var/hues-of-grey.webp' },
      { n: 'Hues of Blue', hex: '#4F6F92', img: '/img/oggetti/3d/ph-5/var/hues-of-blue.webp' },
      { n: 'Monochrome Black', hex: '#2A2A2A', img: '/img/oggetti/3d/ph-5/var/monochrome-black.webp' },
    ],
    inCasa: { img: G + 'ph5-in-green-life.jpg', didascalia: 'Hues of Orange sopra il tavolo tondo', progetto: 'Green Life, Monza', url: GL },
    attacco: 'Nel 1958 le lampadine cambiavano forma e misura di continuo. Poul Henningsen, stanco di rincorrerle, disegnò una lampada che non avesse più bisogno di sapere quale lampadina c’era dentro: da qualunque punto la guardi, la luce non ti arriva mai negli occhi.',
    scheda: [['Designer', 'Poul Henningsen'], ['Produttore', 'Louis Poulsen, Danimarca'], ['Anno', '1958'], ['Misure', 'Ø 50 cm · H 26,7 cm'], ['Materiali', 'Alluminio verniciato'], ['Attacco', 'E27, dimmerabile']],
    capitoli: [
      { k: '01', titolo: 'Prima della PH 5, un’idea del 1926', testo: [
        'Il cuore della lampada è un principio che Henningsen aveva messo a punto più di trent’anni prima: il sistema a tre paralumi presentato nel 1926, quello che fece conoscere Louis Poulsen come produttore di luce innovativa.',
        'Ogni paralume riflette la luce verso il basso e verso quello successivo, così la sorgente resta nascosta e la stanza riceve solo luce già “ammorbidita”.' ] },
      { k: '02', titolo: 'Una resa ai produttori di lampadine', testo: [
        'Quando le lampadine diventarono standard, Henningsen aggiunse altri elementi al sistema per tenere sotto controllo la nuova sorgente. Nacque così la PH 5, pensata per funzionare con qualunque lampadina dell’epoca senza abbagliare.',
        'La luce scende quasi tutta sul tavolo, ma una parte illumina i paralumi stessi: è per questo che la lampada sembra accesa “da dentro” anche guardandola di lato.' ] },
      { k: '03', titolo: 'L’uomo della luce morbida', testo: [
        'Architetto di formazione, giornalista e scrittore, Henningsen lavorò con Louis Poulsen dal 1925 fino alla morte e fu il primo direttore della rivista aziendale NYT. I suoi studi su luce, ombra, abbagliamento e resa dei colori sono ancora la base del lavoro del marchio.' ] },
      { k: '04', titolo: 'Sessant’anni dopo, il colore', testo: [
        'Nel 2017 arriva la PH 5 Mini, la prima versione ridotta. Per i sessant’anni, nel 2018, la PH 5 esce in una serie di combinazioni cromatiche sfumate: è da lì che nasce la Hues of Orange che abbiamo scelto per Green Life, con il piccolo disco antiabbagliamento blu al centro.' ] },
    ],
    citazione: { t: '“Con la nuova PH 5 mi arrendo ai produttori di lampadine.”', chi: 'Poul Henningsen, alla presentazione', url: 'https://www.louispoulsen.com/en/press/ph-5' },
    linea: [
      { a: '1925', t: 'Inizia la collaborazione tra Henningsen e Louis Poulsen' },
      { a: '1926', t: 'Il sistema a tre paralumi' },
      { a: '1958', t: 'Nasce la PH 5' },
      { a: '2017', t: 'PH 5 Mini, Ø 30 cm' },
      { a: '2018', t: 'Le nuove sfumature per i 60 anni' },
    ],
    anatomia: { titolo: 'Come funziona: la luce rimbalza, non abbaglia', testo: 'Scorri: i paralumi si separano e mostrano il percorso della luce. Nessun punto di vista lascia vedere la lampadina.', parti: ['Calotta superiore', 'Paralume grande', 'Paralume inferiore', 'Anelli riflettenti interni', 'Disco antiabbagliamento colorato', 'Lampadina, sempre nascosta'], soglie: [0.05, 0.12, 0.19, 0.26, 0.33, 0.41] },
    doveLoTrovi: [
      { k: 'MoMA, New York', t: 'La PH 5 del 1958 è nella collezione di architettura e design, dono del produttore.', url: 'https://www.moma.org/collection/works/3219' },
      { k: 'Le case danesi', t: 'In Danimarca è così diffusa da essere considerata la lampada di casa per eccellenza sopra il tavolo da pranzo.', url: 'https://www.finnishdesignshop.com/design-stories/classic/poul-henningsen-master-of-soft-light' },
      { k: 'Louis Poulsen', t: 'Sessant’anni dopo è ancora il modello più venduto del marchio.', url: 'https://www.louispoulsen.com/en-us/press/ph-5' },
      { k: 'Langelinie Pavillonen, Copenaghen', t: 'Dalla stessa famiglia nasce la PH Artichoke, disegnata per questo ristorante modernista dove è ancora appesa.', url: 'https://www.moma.org/collection/works/3215' },
    ],
    colori: [['Classic White', '#F2F0EA'], ['Hues of Orange', '#D7642F'], ['Hues of Green', '#6F8C5A'], ['Hues of Rose', '#D9A3A0'], ['Hues of Grey', '#9A9A96'], ['Hues of Blue', '#4F6F92'], ['Monochrome Black', '#1F1F1F']],
    originale: [
      { n: 'PH 5 · Hues of Orange', nota: 'Ø 50 cm, la versione di Green Life', prezzo: 'listino circa 1.000 €', url: 'https://www.louispoulsen.com/en/product/ph-5', dove: 'Louis Poulsen' },
      { n: 'PH 5 · Hues of Orange', nota: 'rivenditore autorizzato, spesso in promozione', prezzo: 'da circa 800 €', url: 'https://www.finnishdesignshop.com/en-be/product/ph-5-pendant-orange', dove: 'Finnish Design Shop' },
    ],
    alternative: [
      { n: 'PH 5 Mini', nota: 'stessa lampada, Ø 30 cm: per tavoli piccoli o una penisola', prezzo: 'da circa 540 €', url: 'https://finnishdesignshop.com/en-ie/product/ph-5-mini-pendant-blue', dove: 'Finnish Design Shop' },
      { n: 'PH 5 originale di seconda mano', nota: 'pezzi autentici da showroom o vintage, verificati da noi', prezzo: 'su richiesta', url: '/contatti', dove: 'Scouting Haus of Rada' },
    ],
    fonti: [
      { label: 'Louis Poulsen, PH 5 (press)', url: 'https://www.louispoulsen.com/en/press/ph-5' },
      { label: 'Louis Poulsen, scheda prodotto', url: 'https://www.louispoulsen.com/en/product/ph-5' },
      { label: 'MoMA, PH 5 Pendant Lamp', url: 'https://www.moma.org/collection/works/3219' },
      { label: 'Architonic, la storia della PH 5', url: 'https://architonic.com/en/story/james-wormald-louis-poulsen-ph5-pendant-lamp-the-history-of-the-three-shade-light/20269541' },
      { label: 'Finnish Design Shop, Poul Henningsen', url: 'https://www.finnishdesignshop.com/design-stories/classic/poul-henningsen-master-of-soft-light' },
    ],
  },
  {
    slug: 'usm-haller',
    cosa: 'Sistema di mobili componibili',
    fuoco: 0.62,
    nome: 'USM Haller',
    sottotitolo: 'Una sfera d’acciaio che tiene insieme tutto',
    designer: 'Fritz Haller e Paul Schärer',
    marchio: 'USM',
    anno: '1963–1965',
    luogo: 'Münsingen, Svizzera',
    colore: '#5B6B3F',
    fondo: '#E6E8DC',
    inchiostro: '#1E2416',
    img: '/img/progetti/green-life/pezzi/usm.webp',
    seq: 34,
    hero: '/img/oggetti/3d/usm-haller/var/verde-oliva-hero.webp',
    manifesto: { t: 'Una sfera, un tubo, un pannello: dal 1965, con tre pezzi si costruisce tutto, dagli uffici di una banca parigina al soggiorno di casa.', img: [] },
    varianti: [
      { n: 'Verde oliva', hex: '#5B6B3F', img: '/img/oggetti/3d/usm-haller/var/verde-oliva.webp' },
      { n: 'Bianco puro', hex: '#E6E4DE', img: '/img/oggetti/3d/usm-haller/var/bianco-puro.webp' },
      { n: 'Nero grafite', hex: '#2B2B2B', img: '/img/oggetti/3d/usm-haller/var/nero-grafite.webp' },
      { n: 'Blu acciaio', hex: '#3F5466', img: '/img/oggetti/3d/usm-haller/var/blu-acciaio.webp' },
      { n: 'Rosso rubino', hex: '#9B2A2A', img: '/img/oggetti/3d/usm-haller/var/rosso-rubino.webp' },
      { n: 'Giallo oro', hex: '#D9A62A', img: '/img/oggetti/3d/usm-haller/var/giallo-oro.webp' },
      { n: 'Grigio medio', hex: '#8E8E8C', img: '/img/oggetti/3d/usm-haller/var/grigio-medio.webp' },
    ],
    inCasa: { img: G + 'usm-in-green-life.jpg', didascalia: 'Tre moduli in verde oliva, 227 cm, con l’Atollo sull’estremità', progetto: 'Green Life, Monza', url: GL },
    attacco: 'Doveva arredare solo gli uffici di una fabbrica di serramenti in un villaggio vicino a Berna. Un ingegnere e un architetto la pensarono come un pezzo d’architettura in miniatura: tre elementi, una sfera, infinite combinazioni.',
    scheda: [['Designer', 'Fritz Haller, Paul Schärer'], ['Produttore', 'USM, Münsingen (CH)'], ['Anno', '1963, brevetto 1965'], ['In Green Life', '3 moduli, 227 cm'], ['Materiali', 'Acciaio cromato, lamiera verniciata a polvere'], ['Colore', 'Verde oliva, edizione speciale']],
    capitoli: [
      { k: '01', titolo: 'Una ferramenta di villaggio', testo: [
        'USM nasce nel 1885 come officina di ferramenta e lavorazione dei metalli. Il nome unisce le iniziali del fondatore, Ulrich Schärer, e del paese, Münsingen: l’azienda è ancora lì.' ] },
      { k: '02', titolo: 'Una fabbrica, poi i suoi mobili', testo: [
        'Nel 1961 entra in azienda il nipote Paul Schärer, ingegnere, e chiede all’architetto Fritz Haller di progettare una nuova fabbrica modulare in acciaio. Inaugurata nel 1965, aveva bisogno di mobili altrettanto flessibili: i due li progettano insieme, partendo dagli uffici di USM.' ] },
      { k: '03', titolo: 'Il nodo', testo: [
        'Il sistema è fatto di tre cose: una sfera cromata, i tubi che vi si avvitano e i pannelli che chiudono i vani. Si monta in ogni direzione, si smonta e si riconfigura quando cambiano le esigenze. Il disegno definitivo con la sfera viene brevettato nel 1965.' ] },
      { k: '04', titolo: 'Da arredo d’ufficio a icona', testo: [
        'La vendita parte nel 1969 con una commessa di 600 postazioni per la banca Rothschild a Parigi. Nel 1988 il sistema viene riconosciuto come opera d’arte applicata ed entra nella collezione del MoMA. Oggi lo guida la quarta generazione della famiglia ed è ancora prodotto a Münsingen.' ] },
    ],
    linea: [
      { a: '1885', t: 'Ulrich Schärer apre l’officina a Münsingen' },
      { a: '1961', t: 'Paul Schärer coinvolge Fritz Haller' },
      { a: '1965', t: 'Nuova fabbrica e brevetto della sfera' },
      { a: '1969', t: '600 postazioni per la banca Rothschild' },
      { a: '1988', t: 'Riconosciuto opera d’arte applicata' },
    ],
    anatomia: { titolo: 'Tre elementi, nessuna vite a vista', testo: 'Scorri: escono le ante, poi i pannelli, e resta il telaio di tubi e sfere. Alla fine si rimonta.', parti: ['Ante a ribalta con serratura', 'Pannelli in lamiera verniciata', 'Tubi in acciaio cromato', 'Sfera cromata, il nodo', 'Piedini regolabili'], soglie: [0.05, 0.16, 0.30, 0.36, 0.42] },
    doveLoTrovi: [
      { k: 'MoMA, New York', t: 'Il sistema è nella collezione del museo.', url: 'https://usm.com/en/stories/creative-since-1965' },
      { k: 'Bibliothèque nationale de France, Parigi', t: 'Gli uffici della biblioteca di Dominique Perrault sono arredati con USM.', url: 'https://www.usm.com/en-uk/about/our-story' },
      { k: 'Banca Rothschild, Parigi', t: 'La prima grande commessa, nel 1969.', url: 'https://usm.com/en/office/about-usm/usm-history' },
      { k: 'La casa Schärer', t: 'La villa in acciaio e vetro che Haller costruì per la famiglia sopra la fabbrica, considerata un’opera chiave del suo lavoro.', url: 'https://usm.com/en/home/about-usm/our-history' },
    ],
    colori: [['Verde oliva', '#5B6B3F'], ['Bianco puro', '#F1F0EC'], ['Nero grafite', '#2B2B2B'], ['Blu acciaio', '#3F5466'], ['Rosso rubino', '#9B2A2A'], ['Giallo oro', '#D9A62A'], ['Grigio medio', '#8E8E8C']],
    originale: [
      { n: 'USM Haller, madia L', nota: '227 cm, tre vani: la misura di Green Life', prezzo: 'da circa 2.400 €', url: 'https://shop.mohd.it/it/haller-sideboard-l-open-1562313803.html', dove: 'Mohd' },
      { n: 'USM Haller, credenza verde oliva', nota: 'edizione speciale in verde oliva', prezzo: 'circa 2.370 €', url: 'https://shop.mohd.it/it/usm-haller-credenza-verde-oliva.html', dove: 'Mohd' },
    ],
    alternative: [
      { n: 'USM Haller mobile basso, verde oliva', nota: 'stesso sistema, meno moduli', prezzo: 'circa 1.720 €', url: 'https://shop.mohd.it/it/usm-haller-mobile-basso-verde-oliva.html', dove: 'Mohd' },
      { n: 'USM Haller originale rigenerato', nota: 'i moduli si smontano e si ricompongono: l’usato è un affare', prezzo: 'su richiesta', url: '/contatti', dove: 'Scouting Haus of Rada' },
    ],
    fonti: [
      { label: 'USM, la storia', url: 'https://usm.com/en/home/about-usm/our-history' },
      { label: 'USM, our story', url: 'https://www.usm.com/en-uk/about/our-story' },
      { label: 'USM, creative since 1965', url: 'https://usm.com/en/stories/creative-since-1965' },
      { label: 'USM, history (office)', url: 'https://usm.com/en/office/about-usm/usm-history' },
    ],
  },
  {
    slug: 'tucroma',
    cosa: 'Sedia con braccioli',
    fuoco: 0.72,
    nome: 'Tucroma',
    sottotitolo: 'Un tubo cromato e due cuscini di pelle',
    designer: 'Guido Faleschini',
    marchio: 'i4 Mariani',
    anno: '1971',
    luogo: 'Mariano Comense',
    colore: '#8A5A33',
    fondo: '#EEE7DC',
    inchiostro: '#151413',
    img: '/img/progetti/green-life/pezzi/tucroma.webp',
    seq: 34,
    hero: '/img/oggetti/3d/tucroma/var/pelle-nera-hero.webp',
    varianti: [
      { n: 'Pelle nera', hex: '#1A1A1A', img: '/img/oggetti/3d/tucroma/var/pelle-nera.webp' },
      { n: 'Cognac', hex: '#8A4B23', img: '/img/oggetti/3d/tucroma/var/cognac.webp' },
      { n: 'Rosso', hex: '#8E1B22', img: '/img/oggetti/3d/tucroma/var/rosso.webp' },
      { n: 'Verde smeraldo', hex: '#1F5A44', img: '/img/oggetti/3d/tucroma/var/verde-smeraldo.webp' },
      { n: 'Bianco latte', hex: '#EDE7DC', img: '/img/oggetti/3d/tucroma/var/bianco-latte.webp' },
    ],
    foto: [
      { src: '/img/oggetti/foto/tucroma/retro.webp', alt: 'Le cinghie di cuoio con gli occhielli, appese al tubo', credito: 'Immagine Haus of Rada, dal modello 3D' },
      { src: '/img/oggetti/foto/tucroma/davanti.webp', alt: 'Tucroma in pelle nera e cromo', credito: 'Immagine Haus of Rada, dal modello 3D' },
    ],
    manifesto: { t: 'Un tubo cromato che non si interrompe mai, due cuscini di pelle appesi come una sella: la Brianza degli anni Settanta attorno a un tavolo tondo.', img: [] },
    inCasa: { img: G + 'tucroma-in-green-life.jpg', didascalia: 'Pelle nera e cromo attorno al tavolo tondo', progetto: 'Green Life, Monza', url: GL },
    attacco: 'Un solo tubo d’acciaio piegato fa da gambe, braccioli e schienale. Due cuscini di pelle ci sono appesi sopra, come in sella. Presentata nel 1971, la Tucroma è ancora una delle sedie da pranzo più cercate da chi fa il nostro mestiere.',
    scheda: [['Designer', 'Guido Faleschini'], ['Produttore', 'i4 Mariani, Mariano Comense'], ['Anno', '1971'], ['Struttura', 'Tubolare d’acciaio cromato'], ['Rivestimento', 'Pelle, cuscini imbottiti'], ['Finiture', 'Cromo, nero, bronzo']],
    capitoli: [
      { k: '01', titolo: 'Quattro fratelli in Brianza', testo: [
        'i4 Mariani nasce nel 1957 a Mariano Comense, nel cuore del distretto del mobile, fondata dai fratelli Biagio, Tarcisio, Umberto ed Emilio Mariani. Il nome viene da loro: i quattro Mariani. L’azienda è ancora di famiglia, alla terza generazione.' ] },
      { k: '02', titolo: '1971: la sedia di Faleschini', testo: [
        'L’architetto Guido Faleschini presenta la Tucroma nel 1971. Il nome dice tutto: tubo cromato. Il telaio è un disegno continuo, i cuscini di pelle sono appesi con cinghie e occhielli, come una sella.',
        'Il catalogo del marchio la descrive come il punto d’incontro tra la tradizione della pelle e del cuoio e il bisogno di modernità degli anni Settanta.' ] },
      { k: '03', titolo: 'Dall’Italia agli Stati Uniti', testo: [
        'Negli anni Settanta e Ottanta la Tucroma arriva negli Stati Uniti attraverso la Pace Collection. Oggi gli esemplari d’epoca con l’etichetta Mariani sono ricercati sul mercato del collezionismo, mentre i4 Mariani continua a produrla e ha allargato la famiglia, fino allo sgabello alto.' ] },
    ],
    linea: [
      { a: '1957', t: 'Nasce i4 Mariani' },
      { a: '1971', t: 'La Tucroma di Guido Faleschini' },
      { a: 'anni ’70', t: 'Distribuita in America dalla Pace Collection' },
      { a: 'oggi', t: 'Ancora in produzione, anche in versione sgabello' },
    ],
    anatomia: { titolo: 'Telaio e sella', testo: 'Scorri: si alzano i cuscini, si sfilano le cinghie e resta il tubo, piegato da terra allo schienale. Poi si rimonta.', parti: ['Cuscino dello schienale', 'Seduta imbottita e trapuntata', 'Cinghie in cuoio con occhielli', 'Telaio in tubo cromato', 'Traversa sotto la seduta'], soglie: [0.04, 0.12, 0.19, 0.33, 0.38] },
    doveLoTrovi: [
      { k: 'Il Salone del Mobile', t: 'i4 Mariani la presenta ancora oggi come uno dei pezzi più richiesti della collezione casa.', url: 'https://www.salonemilano.it/en/brands/i-4-mariani' },
      { k: 'Il mercato del vintage', t: 'Le serie anni Settanta, spesso in pelli colorate, passano di mano tra i grandi mercanti di design.', url: 'https://www.1stdibs.com/creators/guido-faleschini/furniture/seating' },
      { k: 'Pace Collection, New York', t: 'Il canale che negli anni Settanta l’ha portata nelle case americane.' },
    ],
    colori: [['Pelle nera, cromo', '#1A1A1A'], ['Cognac, cromo', '#8A4B23'], ['Rosso, nero', '#8E1B22'], ['Verde smeraldo', '#1F5A44'], ['Bianco latte', '#EDE7DC']],
    originale: [
      { n: 'Tucroma, nuova', nota: 'i4 Mariani, pelle e finitura a scelta', prezzo: 'prezzo su richiesta, indicativamente da 1.200 € a sedia', url: 'https://www.salonemilano.it/en/prodotti/i-4-mariani/tucroma', dove: 'i4 Mariani' },
    ],
    alternative: [
      { n: 'Tucroma anni ’70', nota: 'originali d’epoca con etichetta Mariani, da verificare pezzo per pezzo', prezzo: 'secondo stato e pelle', url: 'https://www.1stdibs.com/buy/tucroma-chairs', dove: '1stDibs' },
      { n: 'Serie da 4 o 6, ricondizionata', nota: 'pelli rifatte e cromature ripulite: la cerchiamo noi', prezzo: 'su richiesta', url: '/contatti', dove: 'Scouting Haus of Rada' },
    ],
    fonti: [
      { label: 'Salone del Mobile, i4 Mariani · Tucroma', url: 'https://www.salonemilano.it/en/prodotti/i-4-mariani/tucroma' },
      { label: 'Architonic, i4 Mariani', url: 'https://www.architonic.com/fr/b/i-4-mariani/3101518' },
      { label: 'Archello, i4 Mariani', url: 'https://archello.com/brand/i-4-mariani-srl' },
      { label: 'Catalogo i4 Mariani 2024', url: 'https://viva-interiors.com/en/catalogs/i4mariani/home-collection-2024/17584/page-87' },
    ],
  },
  {
    slug: 'wassily',
    cosa: 'Poltrona',
    fuoco: 0.72,
    nome: 'Wassily',
    sottotitolo: 'Il manubrio di una bicicletta diventato poltrona',
    designer: 'Marcel Breuer',
    marchio: 'Knoll',
    anno: '1925',
    luogo: 'Bauhaus, Dessau',
    colore: '#A8402C',
    fondo: '#E8E3DA',
    inchiostro: '#1C1C1B',
    hero: '/img/oggetti/foto/wassily/scontornata.webp',
    seq: 34,
    varianti: [
      { n: 'Pelle nera', hex: '#151515', img: '/img/oggetti/3d/wassily/var/pelle-nera.webp' },
      { n: 'Pelle bianca', hex: '#EEE9E0', img: '/img/oggetti/3d/wassily/var/pelle-bianca.webp' },
      { n: 'Pelle cuoio', hex: '#9C6436', img: '/img/oggetti/3d/wassily/var/pelle-cuoio.webp' },
      { n: 'Tela', hex: '#CFC7B5', img: '/img/oggetti/3d/wassily/var/tela.webp' },
      { n: 'Onyx ultra matt', hex: '#2A2A2A', img: '/img/oggetti/3d/wassily/var/onyx.webp' },
    ],
    manifesto: { t: 'Il manubrio di una bicicletta, un tubo d’acciaio piegato e quattro fasce di tela: nel 1925 la poltrona perde il suo peso e diventa un disegno nello spazio.', img: [] },
    foto: [
      { src: '/img/oggetti/foto/wassily/02.jpg', alt: 'Wassily nella sede del Bauhaus a Dessau, dove è nata', credito: 'Lorkan', url: 'https://commons.wikimedia.org/wiki/File:Bauhaus_3_Chair.jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/wassily/26.jpg', alt: 'Lo scalone del Bauhaus di Dessau, l’edificio di Gropius del 1926', credito: 'PtrQs', url: 'https://commons.wikimedia.org/wiki/File:20160507_BauhausTreppe_Dessau_DSC00552_PtrQs.jpg', licenza: 'CC BY-SA 4.0' },
      { src: '/img/oggetti/foto/wassily/15.jpg', alt: 'Una B3 originale al Centre Pompidou, Parigi: di profilo si legge il disegno del tubo', credito: 'Sailko', url: 'https://commons.wikimedia.org/wiki/File:Marcel_breuer,_poltrona_B_3,_1925,_01.JPG', licenza: 'CC BY 3.0' },
      { src: '/img/oggetti/foto/wassily/16.jpg', alt: 'La stessa B3 di fronte, con le fasce di tela Eisengarn', credito: 'Sailko', url: 'https://commons.wikimedia.org/wiki/File:Marcel_breuer,_poltrona_B_3,_1925,_02.JPG', licenza: 'CC BY 3.0' },
      { src: '/img/oggetti/foto/wassily/10.jpg', alt: 'La sala della musica disegnata da Kandinsky nel 1931, ricostruita: il pittore da cui la poltrona ha preso il nome', credito: 'Andrew Ross', url: 'https://commons.wikimedia.org/wiki/File:Kandinsky_Music_Room_(2).jpg', licenza: 'CC BY 2.0' },
      { src: '/img/oggetti/foto/wassily/51.jpg', alt: 'L’ufficio del direttore al Bauhaus di Dessau, ricostruito com’era nel 1926', credito: 'JensKunstfreund', url: 'https://commons.wikimedia.org/wiki/File:Das_Direktorenzimmer_im_Bauhausgeb%C3%A4ude_Dessau_-_Rekonstruktion_des_Zustands_um_1926_(01).jpg', licenza: 'CC BY-SA 4.0' },
      { src: '/img/oggetti/foto/wassily/19.jpg', alt: 'L’edizione Gavina del 1964, quella che le diede il nome Wassily', credito: 'Sailko', url: 'https://commons.wikimedia.org/wiki/File:Sedia_wassily,_marcel_breuer,_disegno_1925,_realizzazione_1964.JPG', licenza: 'CC BY-SA 3.0' },
      { src: '/img/oggetti/foto/wassily/17.jpg', alt: 'Agli archivi MillerKnoll, accanto alla Barcelona di Mies', credito: 'MSwierenga', url: 'https://commons.wikimedia.org/wiki/File:MillerKnoll_Archives_Wassily_chair_and_Barcelona_chair.jpg', licenza: 'CC BY 4.0' },
      { src: '/img/oggetti/foto/wassily/21.jpg', alt: 'In cuoio rosso, al museo d’arte dell’Università dell’Arizona', credito: 'Daderot', url: 'https://commons.wikimedia.org/wiki/File:Wassily_Chair_by_Marcel_Breuer,_reproduction,_1925,_chrome_covered_steel_and_belting_leather_-_University_of_Arizona_Museum_of_Art_-_University_of_Arizona_-_Tucson,_AZ_-_DSC08026.jpg', licenza: 'CC0' },
      { src: '/img/oggetti/foto/wassily/25.jpg', alt: 'In cuoio naturale, al museo', credito: 'Tim Evanson', url: 'https://commons.wikimedia.org/wiki/File:B3_chair_-_Marcel_Breuer_(27986822589).jpg', licenza: 'CC BY-SA 2.0' },
      { src: '/img/oggetti/foto/wassily/20.jpg', alt: 'Due Wassily al Museo Numantino di Soria', credito: 'MiguelAlanCS', url: 'https://commons.wikimedia.org/wiki/File:Sillas_Wassily_20211201_180743.jpg', licenza: 'CC BY-SA 4.0' },
    ],
    inCasa: { img: G + 'wassily-in-green-life.jpg', didascalia: 'Pelle nera nell’angolo del living, accanto alla madia di USM Haller', progetto: 'Green Life, Monza', url: GL },
    attacco: 'Nel 1925 Marcel Breuer ha ventitré anni, dirige la falegnameria del Bauhaus e ha appena comprato una bicicletta. Guarda il manubrio: se il tubo d’acciaio si può piegare così, si può piegare anche in una poltrona.',
    scheda: [['Designer', 'Marcel Breuer'], ['Produttore', 'Knoll (dal 1968)'], ['Anno', '1925'], ['Nome originale', 'Modello B3'], ['Misure', 'L 79 · P 69 · H 73 cm'], ['Materiali', 'Tubo d’acciaio cromato, cinghie in pelle']],
    capitoli: [
      { k: '01', titolo: 'Una bicicletta Adler', testo: [
        'Breuer era stato allievo del Bauhaus e nel 1925 ne guidava il laboratorio del mobile a Dessau. Leggerezza e resistenza del manubrio della sua bicicletta lo convincono: il tubo d’acciaio, prodotto in serie, può diventare un mobile.' ] },
      { k: '02', titolo: 'Un idraulico e un tessuto da vele', testo: [
        'Per il prototipo si fa aiutare da un idraulico, che sapeva piegare i tubi. Al posto dell’imbottitura usa fasce tese di tela molto resistente. Il club chair tradizionale, pesante e imbottito, è ridotto a poche linee e a quattro piani sospesi.' ] },
      { k: '03', titolo: 'Kandinsky e un nome arrivato dopo', testo: [
        'Non fu disegnata per Kandinsky, collega di Breuer al Bauhaus, ma il pittore la ammirò e Breuer gliene fece una copia. Il nome Wassily arriva quasi quarant’anni dopo: nel 1962 Dino Gavina la rimette in produzione in Italia e, scoperto l’aneddoto, la battezza così.' ] },
      { k: '04', titolo: 'Knoll, dal 1968', testo: [
        'Nel 1968 Knoll compra la Gavina, in buona parte per la collezione Breuer. Da allora la produce con la firma del designer incisa su ogni pezzo, in pelle o in tela, con telaio cromato o verniciato.' ] },
    ],
    linea: [
      { a: '1925', t: 'Il prototipo B3 al Bauhaus di Dessau' },
      { a: 'anni ’20', t: 'Prodotta da Standard Möbel, poi da Thonet' },
      { a: '1962', t: 'Gavina la riedita e la chiama Wassily' },
      { a: '1968', t: 'Knoll acquisisce Gavina' },
    ],
    anatomia: { titolo: 'Linee nello spazio', testo: 'Scorri: le fasce si sfilano una a una e resta solo il disegno del tubo. Poi si rimonta.', parti: ['Braccioli e fianchi, in fasce tese', 'Schienale, fascia alta e fascia bassa', 'Seduta sospesa', 'Telai laterali, da terra al bracciolo', 'Scocca e traverse'], soglie: [0.05, 0.14, 0.23, 0.30, 0.36] },
    doveLoTrovi: [
      { k: 'MoMA, New York', t: 'Club chair modello B3, in tubo cromato e tela.', url: 'https://www.moma.org/collection/works/2851' },
      { k: 'The Met, New York', t: 'Nella collezione del museo, con la storia della bicicletta.', url: 'https://www.metmuseum.org/art/collection/search/485067' },
      { k: 'Centre Pompidou, Parigi', t: 'Il Fauteuil club B3, con la nota sull’idraulico e la tela.', url: 'https://www.centrepompidou.fr/en/ressources/oeuvre/cdzKkg' },
    ],
    colori: [['Pelle nera, cromo', '#151515'], ['Pelle bianca, cromo', '#EEE9E0'], ['Pelle cuoio, cromo', '#9C6436'], ['Tela, cromo', '#CFC7B5'], ['Onyx ultra matt', '#2A2A2A']],
    originale: [
      { n: 'Wassily, Knoll', nota: 'pelle nera, telaio cromato: la versione di Green Life', prezzo: 'circa 2.800 €', url: 'https://www.myareadesign.it/en/office/sofas-and-armchairs/knoll-armchair-wassily-by-marcel-breuer.2.1.189.gp.9945.uw', dove: 'Myareadesign' },
    ],
    alternative: [
      { n: 'Wassily Knoll di seconda mano', nota: 'originale con firma incisa, controllato', prezzo: 'da circa 1.200 €', url: 'https://deesup.com/en/shop/wassily-chair-pelle-nero-knoll-39153', dove: 'Deesup' },
      { n: 'Edizione Gavina 1962–1968', nota: 'per collezionisti: la riedizione che le ha dato il nome', prezzo: 'su richiesta', url: '/contatti', dove: 'Scouting Haus of Rada' },
    ],
    fonti: [
      { label: 'MoMA, Club chair B3', url: 'https://www.moma.org/collection/works/2851' },
      { label: 'The Met, “Wassily” Armchair', url: 'https://www.metmuseum.org/art/collection/search/485067' },
      { label: 'Centre Pompidou, Fauteuil club B3', url: 'https://www.centrepompidou.fr/en/ressources/oeuvre/cdzKkg' },
      { label: 'Knoll, Marcel Breuer', url: 'https://www.knoll.com/designer/Marcel-Breuer' },
      { label: 'Wikipedia, Wassily Chair', url: 'https://en.wikipedia.org/wiki/Wassily_chair' },
    ],
  },
  {
    slug: 'atollo',
    cosa: 'Lampada da tavolo',
    fuoco: 0.75,
    nome: 'Atollo',
    sottotitolo: 'Tre solidi e un’isola di luce',
    designer: 'Vico Magistretti',
    marchio: 'Oluce',
    anno: '1977',
    luogo: 'Milano',
    colore: '#A8743A',
    fondo: '#ECE6DC',
    inchiostro: '#141414',
    seq: 40,
    hero: '/img/oggetti/3d/atollo/var/nero-hero.webp',
    manifesto: { t: 'Un cilindro, un cono, una semisfera: tre solidi che, quando si accendono, diventano un’isola di luce.', img: [] },
    foto: [
      { src: '/img/oggetti/foto/atollo/accesa-nera.jpg', alt: 'Atollo nera accesa: la luce calda dentro la cupola bianca illumina il cono', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/tre-finiture.jpg', alt: 'Tre Atollo in vetro bianco, nero lucido e oro satinato su un piano di cemento', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/camino.jpg', alt: 'Tre Atollo in vetro bianco accese sul piano del camino, sotto una boiserie di legno chiaro', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/salotto-scuro.jpg', alt: 'Due Atollo nere su un tavolino in un salotto dai toni scuri', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/oro-divano.jpg', alt: 'Atollo oro satinato su un tavolino nero accanto a un divano in velluto ruggine', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/bianca-accesa.jpg', alt: 'Atollo in vetro opale accesa, vista dal basso: lo stelo e le due lampadine sotto la cupola', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/coppia-nera.jpg', alt: 'Due Atollo nere di misure diverse su un tavolo di metallo brunito', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/corpo-senza-cupola.jpg', alt: 'Il corpo nero senza cupola: stelo, portalampade e filetto in cima al cono', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/dentro-la-cupola.jpg', alt: 'Dentro la cupola: lo stelo bianco e le due lampadine E27', credito: 'Immagine di repertorio' },
      { src: '/img/oggetti/foto/atollo/vista-da-sotto.jpg', alt: 'Atollo bianca vista da sotto: la cupola, i portalampade e il fondo in feltro', credito: 'Immagine di repertorio' },
    ],
    varianti: [
      { n: 'Nero', hex: '#151515', img: '/img/oggetti/3d/atollo/var/nero.webp' },
      { n: 'Bianco', hex: '#EDEBE6', img: '/img/oggetti/3d/atollo/var/bianco.webp' },
      { n: 'Bronzo satinato', hex: '#8A6A45', img: '/img/oggetti/3d/atollo/var/bronzo-satinato.webp' },
      { n: 'Oro satinato', hex: '#C9A464', img: '/img/oggetti/3d/atollo/var/oro-satinato.webp' },
    ],
    inCasa: { img: G + 'atollo-in-green-life.jpg', didascalia: 'Nera lucida sulla madia verde di USM Haller, accanto alla TV', progetto: 'Green Life, Monza', url: GL },
    attacco: 'Un cilindro, un cono e una semisfera, messi uno sopra l’altro come in un esercizio di geometria. Vico Magistretti li ha montati nel 1977 e ha ridisegnato l’idea stessa di lampada da tavolo.',
    scheda: [['Designer', 'Vico Magistretti'], ['Produttore', 'Oluce, Milano'], ['Anno', '1977'], ['Premio', 'Compasso d’Oro 1979'], ['Misure', '238: Ø 25 · H 35 cm · 239: Ø 38 · H 50 cm · 233: Ø 50 · H 70 cm'], ['Luce', '2 lampadine E27 sotto la cupola'], ['Materiali', 'Alluminio verniciato']],
    capitoli: [
      { k: '01', titolo: 'Geometria pura', testo: [
        'L’Atollo nasce dall’accostamento di tre forme elementari. La semisfera sembra appoggiata sul cono quasi senza toccarlo: la luce esce da quella fessura, diretta verso il basso e riflessa sul corpo della lampada.' ] },
      { k: '02', titolo: 'Il Compasso d’Oro', testo: [
        'Nel 1979 vince il Compasso d’Oro. Per Magistretti è il secondo, dopo quello del 1967 per la Eclisse di Artemide. Da allora l’Atollo è diventata il segno di riconoscimento di Oluce.' ] },
      { k: '03', titolo: 'Dal museo al comodino', testo: [
        'Entra nelle collezioni di molti musei di design, dal Victoria and Albert di Londra alla collezione permanente del design italiano della Triennale. E intanto nelle case: piccola, media e grande, in metallo o in vetro opalino.' ] },
    ],
    linea: [
      { a: '1977', t: 'Magistretti disegna l’Atollo' },
      { a: '1979', t: 'Compasso d’Oro' },
      { a: 'oggi', t: 'Tre misure, metallo e vetro, nuove finiture' },
    ],
    anatomia: { titolo: 'Come si monta', testo: 'Scorri: si svita il pomello, si alza la cupola, escono le lampadine e lo stelo, poi cono e cilindro. Alla fine si rimonta e si accende.', parti: ['Pomello di fissaggio', 'Cupola a semisfera, bianca dentro', 'Due lampadine E27', 'Portalampade, stelo e filetto', 'Cono', 'Cilindro e fondo in feltro'], soglie: [0.04, 0.12, 0.24, 0.32, 0.40, 0.46] },
    doveLoTrovi: [
      { k: 'Victoria and Albert Museum, Londra', t: 'L’Atollo 233 è nelle collezioni del museo.', url: 'https://collections.vam.ac.uk/item/O374083' },
      { k: 'Triennale di Milano', t: 'Collezione permanente del design italiano 1945–1990.', url: 'https://shop.mohd.it/it/atollo-238-lampada-da-tavolo.html' },
      { k: 'MoMA, Philadelphia, Zurigo, Monaco', t: 'Le collezioni che il produttore elenca dal 1979 in poi.', url: 'https://shop.mohd.it/en/magazine/icon-born-atollo/' },
    ],
    colori: [['Nero', '#151515'], ['Bianco', '#F1EFEA'], ['Bronzo satinato', '#8A6A45'], ['Oro satinato', '#C9A464'], ['Nickel nero satinato', '#3A3936'], ['Vetro opalino', '#F5F3EE']],
    originale: [
      { n: 'Atollo 239, nero', nota: 'Ø 38 · H 50 cm, la misura media: quella di Green Life', prezzo: 'prezzo da verificare', url: 'https://shop.mohd.it/it/atollo-metallo-lampada-da-tavolo.html', dove: 'Mohd' },
    ],
    alternative: [
      { n: 'Atollo 238, nero', nota: 'la versione piccola, Ø 25 · H 35 cm', prezzo: 'circa 790 €', url: 'https://www.finnishdesignshop.com/en-gr/product/atollo-238-table-lamp-black', dove: 'Finnish Design Shop' },
      { n: 'Atollo 238 nuova, fine serie', nota: 'la versione piccola da rivenditori professionali', prezzo: 'da circa 575 €', url: 'https://www.ebay.de/itm/264444928890', dove: 'eBay, venditore professionale' },
      { n: 'Westwing Walter XL', nota: 'non è un’Atollo: lampada a fungo laccata, corpo arrotondato, H 55 cm, 2 × E27', prezzo: '169 €', url: 'https://www.westwing.it/en/large-retro-table-lamp-walter-en-24wes98562.html', dove: 'Westwing', img: '/img/oggetti/foto/atollo/alt-walter.webp' },
      { n: 'Atollo d’epoca', nota: 'prime edizioni anni ’70 e ’80, da verificare', prezzo: 'su richiesta', url: '/contatti', dove: 'Scouting Haus of Rada' },
    ],
    fonti: [
      { label: 'V&A, Atollo 233', url: 'https://collections.vam.ac.uk/item/O374083' },
      { label: 'Mohd, la storia dell’Atollo', url: 'https://shop.mohd.it/en/magazine/icon-born-atollo/' },
      { label: 'Mohd, Atollo 238', url: 'https://shop.mohd.it/it/atollo-238-lampada-da-tavolo.html' },
      { label: 'Finnish Design Shop, Atollo 238', url: 'https://www.finnishdesignshop.com/en-gr/product/atollo-238-table-lamp-black' },
    ],
  },
];

export const OGGETTO = Object.fromEntries(OGGETTI.map((o) => [o.slug, o]));
