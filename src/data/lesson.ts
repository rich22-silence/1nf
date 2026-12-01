import type { Developer } from '../types'

export const principles = [
  { icon: '◫', number: '01', title: 'Une case, une valeur', text: 'Chaque case contient une seule valeur. Pas de liste ni de plusieurs éléments réunis dans une case.' },
  { icon: '▦', number: '02', title: 'Pas de colonnes répétées', text: 'Évite Téléphone_1, Téléphone_2 ou Cours_1, Cours_2. Enregistre chaque élément sur une nouvelle ligne.' },
  { icon: '⌑', number: '03', title: 'Une clé primaire', text: 'Chaque ligne doit avoir un identifiant unique. Il peut utiliser une colonne ou plusieurs colonnes ensemble.' },
  { icon: '↗', number: '04', title: 'Un même type par colonne', text: 'Toutes les valeurs d’une colonne doivent être du même type et avoir le même sens : par exemple, des dates dans Date.' },
]

export const developers: Developer[] = [
  { name: 'Gloria', role: 'La créative', color: '#a1a1aa', initials: 'G', verdict: 'wrong', description: 'Plusieurs satellites sont réunis dans la même cellule. La valeur n’est pas atomique.', headers: ['ID', 'Fusée', 'Satellites'], rows: [['L-01', 'Falcon 9', 'Starlink-1, Starlink-2, Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3']] },
  { name: 'Junior', role: 'Le prévoyant', color: '#71717a', initials: 'J', verdict: 'wrong', description: 'Les colonnes satellite1, satellite2… forment un groupe répétitif et limitent le nombre de satellites.', headers: ['ID', 'Fusée', 'Satellite 1', 'Satellite 2', 'Satellite 3'], rows: [['L-01', 'Falcon 9', 'Starlink-1', 'Starlink-2', 'Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3', '—', '—']] },
  { name: 'Richard', role: 'Le méthodique', color: '#d4d4d8', initials: 'R', verdict: 'right', description: 'Une ligne par satellite transporté. La clé composée (id_lancement, id_satellite) identifie chaque association.', headers: ['ID lancement', 'Fusée', 'Satellite'], rows: [['L-01', 'Falcon 9', 'Starlink-1'], ['L-01', 'Falcon 9', 'Starlink-2'], ['L-01', 'Falcon 9', 'Starlink-3'], ['L-02', 'Ariane 6', 'CSO-3']] },
]

