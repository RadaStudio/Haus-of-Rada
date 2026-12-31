// Gli step del progetto, per i progetti con la pagina "cinematografica" (film in testa)
export type Step = { k: string; t: string };
export const PROCESSO: Record<string, Step[]> = {
  'green-life': [
    { k: 'Ascolto', t: 'La pianta del costruttore e il modo di vivere di chi la abiterà: un open space esposto a sud e 34 m² di terrazzo coperto.' },
    { k: 'Progetto', t: 'Un concept caldo e grafico: noce scuro e Calacatta in cucina, rovere a spina, la boiserie in asse con la madia, la sospensione arancio sul tavolo tondo.' },
    { k: 'Visualizzo', t: 'La camminata, le stanze a 360° e la pianta arredata vista dall’alto: la casa si vede e si percorre prima che esista.' },
    { k: 'Accompagno', t: 'Il cantiere è in corso: fornitori, acquisti e ultimi dettagli, fino alla consegna delle chiavi.' },
  ],
};
