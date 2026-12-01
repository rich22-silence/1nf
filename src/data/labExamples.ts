import type { LabExample } from '../types'

export const labExamples: LabExample[] = [
  {
    id: 'lancements', icon: '🚀', category: 'AÉROSPATIAL', title: 'Lancements spatiaux', subtitle: 'Une fusée. Plusieurs satellites.',
    brief: 'L’agence note chaque lancement : la fusée, la date et les satellites à bord. Un lancement peut avoir plusieurs satellites.',
    tableName: 'LANCEMENTS', terminal: 'Préparer le tableau des missions et satellites…', solution: 'Écris une ligne par satellite. Les numéros de la mission et du satellite permettent de retrouver chaque ligne.',
    proposals: [
      { headers: ['MISSION', 'FUSÉE', 'SATELLITES'], rows: [['M-204', 'Ariane 6', 'Pléiades Neo 5, 6'], ['M-205', 'Falcon 9', 'Starlink-42']], verdict: 'wrong', description: 'La case contient deux satellites. Mets un seul satellite dans chaque case.', problemColumns: [2] },
      { headers: ['MISSION', 'FUSÉE', 'SAT. 1', 'SAT. 2', 'SAT. 3'], rows: [['M-204', 'Ariane 6', 'Pléiades 5', 'Pléiades 6', '—'], ['M-205', 'Falcon 9', 'Starlink-42', 'Starlink-43', 'Starlink-44']], verdict: 'wrong', description: 'Chaque case remplie contient une seule valeur. Le signe « — » indique une valeur manquante et ne viole pas à lui seul la 1NF. Mais les colonnes Satellite 1, 2 et 3 forment un groupe répétitif : le tableau ne respecte donc pas la 1NF. Ces colonnes peuvent aussi gaspiller de l’espace.', problemColumns: [2, 3, 4] },
      { headers: ['MISSION', 'FUSÉE', 'SATELLITE'], rows: [['M-204', 'Ariane 6', 'Pléiades Neo 5'], ['M-204', 'Ariane 6', 'Pléiades Neo 6'], ['M-205', 'Falcon 9', 'Starlink-42'], ['M-205', 'Falcon 9', 'Starlink-43']], verdict: 'right', description: 'Chaque ligne contient un satellite. Le numéro de mission et celui du satellite permettent de reconnaître la ligne.' },
    ],
  },
  {
    id: 'commandes', icon: '🛒', category: 'COMMERCE', title: 'Commandes en ligne', subtitle: 'Un panier. Plusieurs articles.',
    brief: 'Une boutique en ligne garde les commandes, les clients et les articles achetés. Une commande peut contenir plusieurs produits, chacun avec sa quantité.',
    tableName: 'COMMANDES', terminal: 'INSERT INTO commandes (articles...) VALUES (...);', solution: 'Une ligne par article de commande, avec (id_commande, id_produit) comme clé composée.',
    proposals: [
      { headers: ['COMMANDE', 'CLIENT', 'ARTICLES'], rows: [['C-731', 'Mina K.', 'Clavier ×1, Souris ×2'], ['C-732', 'Noé D.', 'Écran ×1']], verdict: 'wrong', description: 'La cellule Articles mélange plusieurs produits et quantités dans une seule valeur.', problemColumns: [2] },
      { headers: ['COMMANDE', 'CLIENT', 'PRODUIT 1', 'PRODUIT 2'], rows: [['C-731', 'Mina K.', 'Clavier ×1', 'Souris ×2'], ['C-732', 'Noé D.', 'Écran ×1', '—']], verdict: 'wrong', description: 'Chaque case remplie contient une seule valeur. Le signe « — » indique une valeur manquante et ne viole pas à lui seul la 1NF. Mais Produit 1 et Produit 2 forment un groupe répétitif : le tableau ne respecte donc pas la 1NF. Ces colonnes peuvent aussi gaspiller de l’espace.', problemColumns: [2, 3] },
      { headers: ['COMMANDE', 'CLIENT', 'PRODUIT', 'QTÉ'], rows: [['C-731', 'Mina K.', 'Clavier', '1'], ['C-731', 'Mina K.', 'Souris', '2'], ['C-732', 'Noé D.', 'Écran', '1']], verdict: 'right', description: 'Une ligne par produit commandé. La quantité reste une valeur simple et chaque association est identifiable.' },
    ],
  },
  {
    id: 'hotels', icon: '🏨', category: 'HÔTELLERIE', title: 'Réservations d’hôtel', subtitle: 'Une réservation. Plusieurs voyageurs.',
    brief: 'Un hôtel enregistre les chambres réservées, les dates et les voyageurs qui occupent chaque chambre. Une réservation peut réunir plusieurs personnes.',
    tableName: 'RÉSERVATIONS', terminal: 'CREATE TABLE reservations (voyageurs...);', solution: 'Une ligne par voyageur et réservation, identifiée par (id_réservation, id_voyageur).',
    proposals: [
      { headers: ['RÉSERVATION', 'CHAMBRE', 'VOYAGEURS'], rows: [['R-088', '204', 'Samira A., Léo A.'], ['R-089', '117', 'Éloi P.']], verdict: 'wrong', description: 'Plusieurs noms sont concaténés dans la même cellule Voyageurs.', problemColumns: [2] },
      { headers: ['RÉSERVATION', 'CHAMBRE', 'VOYAGEUR 1', 'VOYAGEUR 2'], rows: [['R-088', '204', 'Samira A.', 'Léo A.'], ['R-089', '117', 'Éloi P.', '—']], verdict: 'wrong', description: 'Chaque case remplie contient une seule valeur. Le signe « — » indique une valeur manquante et ne viole pas à lui seul la 1NF. Mais Voyageur 1 et Voyageur 2 forment un groupe répétitif : le tableau ne respecte donc pas la 1NF. Ces colonnes peuvent aussi gaspiller de l’espace.', problemColumns: [2, 3] },
      { headers: ['RÉSERVATION', 'CHAMBRE', 'VOYAGEUR'], rows: [['R-088', '204', 'Samira A.'], ['R-088', '204', 'Léo A.'], ['R-089', '117', 'Éloi P.']], verdict: 'right', description: 'Chaque voyageur occupe sa propre ligne. La réservation peut accueillir autant de voyageurs que nécessaire.' },
    ],
  },
  {
    id: 'playlists', icon: '🎧', category: 'MUSIQUE', title: 'Playlists musicales', subtitle: 'Une playlist. Plusieurs morceaux.',
    brief: 'Une application musicale conserve les playlists de ses membres et les morceaux qui les composent. Chaque playlist peut contenir beaucoup de titres.',
    tableName: 'PLAYLISTS', terminal: 'SELECT * FROM playlists WHERE titres...;', solution: 'Une ligne par morceau dans la playlist, identifiée par (id_playlist, id_morceau).',
    proposals: [
      { headers: ['PLAYLIST', 'MEMBRE', 'TITRES'], rows: [['P-12', 'Jules', 'Soleil bleu, Minuit, Encore'], ['P-13', 'Awa', 'Rivage']], verdict: 'wrong', description: 'La liste de titres n’est pas une valeur atomique : impossible de filtrer proprement chaque morceau.', problemColumns: [2] },
      { headers: ['PLAYLIST', 'MEMBRE', 'TITRE 1', 'TITRE 2', 'TITRE 3'], rows: [['P-12', 'Jules', 'Soleil bleu', 'Minuit', 'Encore'], ['P-13', 'Awa', 'Rivage', '—', '—']], verdict: 'wrong', description: 'Chaque case remplie contient une seule valeur. Les signes « — » indiquent des valeurs manquantes et ne violent pas à eux seuls la 1NF. Mais les colonnes Titre 1, 2 et 3 forment un groupe répétitif : le tableau ne respecte donc pas la 1NF. Ces colonnes peuvent aussi gaspiller de l’espace.', problemColumns: [2, 3, 4] },
      { headers: ['PLAYLIST', 'MEMBRE', 'MORCEAU'], rows: [['P-12', 'Jules', 'Soleil bleu'], ['P-12', 'Jules', 'Minuit'], ['P-12', 'Jules', 'Encore'], ['P-13', 'Awa', 'Rivage']], verdict: 'right', description: 'Une ligne par morceau : les playlists peuvent grandir sans ajouter de colonnes.' },
    ],
  },
]
