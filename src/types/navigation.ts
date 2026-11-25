export type Screen =
  | 'home'
  | 'search'
  | 'results'
  | 'destination'
  | 'route'
  | 'navigation'
  | 'elevator'
  | 'arrival'
  | 'problem'
  | 'location'
  | 'routeType'
  | 'newRoute'
  | 'detour'
  | 'unavailable'
  | 'help'

export const screenTitles: Record<Screen, string> = {
  home: 'Domov',
  search: 'Vyhľadávanie',
  results: 'Výsledky',
  destination: 'Cieľ',
  route: 'Pôvodná trasa',
  navigation: 'Navigácia',
  elevator: 'Výťah',
  arrival: 'Ste na mieste',
  problem: 'Problém na trase',
  location: 'Vaša poloha',
  routeType: 'Typ trasy',
  newRoute: 'Nová trasa',
  detour: 'Pokyny pre obchádzku',
  unavailable: 'Trasa nedostupná',
  help: 'Pomoc',
}
