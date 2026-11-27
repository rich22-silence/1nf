import type { Developer } from '../types'

export const principles = [
  { icon: '◫', number: '01', title: 'Une cellule, une valeur', text: 'Chaque case contient une seule information, claire et facile à lire.' },
  { icon: '▦', number: '02', title: 'Pas de colonnes en série', text: 'Évite satellite1, satellite2, satellite3 : ce sont des groupes répétitifs.' },
  { icon: '⌑', number: '03', title: 'Chaque ligne est identifiable', text: 'Une clé primaire distingue chaque ligne de toutes les autres.' },
  { icon: '↗', number: '04', title: 'Des données qui se requêtent', text: 'Les valeurs atomiques rendent le tri, la recherche et les mises à jour plus simples.' },
]

export const developers: Developer[] = [
  { name: 'Alice', role: 'La pragmatique', color: '#a1a1aa', initials: 'A', verdict: 'wrong', description: 'Plusieurs satellites sont réunis dans la même cellule. La valeur n’est pas atomique.', headers: ['ID', 'Fusée', 'Satellites'], rows: [['L-01', 'Falcon 9', 'Starlink-1, Starlink-2, Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3']] },
  { name: 'Bruno', role: 'Le prévoyant', color: '#71717a', initials: 'B', verdict: 'wrong', description: 'Les colonnes satellite1, satellite2… forment un groupe répétitif et limitent le nombre de satellites.', headers: ['ID', 'Fusée', 'Satellite 1', 'Satellite 2', 'Satellite 3'], rows: [['L-01', 'Falcon 9', 'Starlink-1', 'Starlink-2', 'Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3', '—', '—']] },
  { name: 'Chloé', role: 'La méthodique', color: '#d4d4d8', initials: 'C', verdict: 'right', description: 'Une ligne par satellite transporté. La clé composée (id_lancement, id_satellite) identifie chaque association.', headers: ['ID lancement', 'Fusée', 'Satellite'], rows: [['L-01', 'Falcon 9', 'Starlink-1'], ['L-01', 'Falcon 9', 'Starlink-2'], ['L-01', 'Falcon 9', 'Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3']] },
]

