export type ConflictStyle = 'Compétition' | 'Compromis' | 'Évitement' | 'Accommodement' | 'Collaboration';

export interface Choice {
  label: string;
  text: string;
  style: ConflictStyle;
}

export interface Question {
  id: number;
  choiceA: Choice;
  choiceB: Choice;
}

export const questions: Question[] = [
  {
    id: 1,
    choiceA: { label: 'A', text: 'Je défends fermement mes positions.', style: 'Compétition' },
    choiceB: { label: 'B', text: 'Je cherche à trouver un terrain d\'entente avec l\'autre personne.', style: 'Compromis' },
  },
  {
    id: 2,
    choiceA: { label: 'A', text: 'J\'évite de créer des tensions inutiles.', style: 'Évitement' },
    choiceB: { label: 'B', text: 'J\'essaie de gagner ma position.', style: 'Compétition' },
  },
  {
    id: 3,
    choiceA: { label: 'A', text: 'Je propose un compromis acceptable.', style: 'Compromis' },
    choiceB: { label: 'B', text: 'Je fais valoir mes arguments avec fermeté.', style: 'Compétition' },
  },
  {
    id: 4,
    choiceA: { label: 'A', text: 'Je cède pour préserver la relation.', style: 'Accommodement' },
    choiceB: { label: 'B', text: 'J\'insiste pour obtenir ce que je veux.', style: 'Compétition' },
  },
  {
    id: 5,
    choiceA: { label: 'A', text: 'Je travaille avec l\'autre pour trouver une solution créative.', style: 'Collaboration' },
    choiceB: { label: 'B', text: 'Je m\'adapte aux besoins de l\'autre.', style: 'Accommodement' },
  },
  {
    id: 6,
    choiceA: { label: 'A', text: 'Je préfère ne pas m\'impliquer dans le conflit.', style: 'Évitement' },
    choiceB: { label: 'B', text: 'Je défends mes intérêts avec détermination.', style: 'Compétition' },
  },
  {
    id: 7,
    choiceA: { label: 'A', text: 'Je cherche une solution qui satisfait les deux parties.', style: 'Collaboration' },
    choiceB: { label: 'B', text: 'Je m\'affirme pour faire prévaloir mon point de vue.', style: 'Compétition' },
  },
  {
    id: 8,
    choiceA: { label: 'A', text: 'Je laisse tomber pour éviter la confrontation.', style: 'Évitement' },
    choiceB: { label: 'B', text: 'Je collabore activement pour résoudre le problème.', style: 'Collaboration' },
  },
  {
    id: 9,
    choiceA: { label: 'A', text: 'Je propose une solution intermédiaire.', style: 'Compromis' },
    choiceB: { label: 'B', text: 'Je travaille ensemble pour une solution gagnant-gagnant.', style: 'Collaboration' },
  },
  {
    id: 10,
    choiceA: { label: 'A', text: 'Je privilégie l\'harmonie plutôt que mes propres intérêts.', style: 'Accommodement' },
    choiceB: { label: 'B', text: 'Je pousse pour obtenir gain de cause.', style: 'Compétition' },
  },
  {
    id: 11,
    choiceA: { label: 'A', text: 'Je me retire du conflit.', style: 'Évitement' },
    choiceB: { label: 'B', text: 'Je m\'engage pleinement dans la recherche d\'une solution commune.', style: 'Collaboration' },
  },
  {
    id: 12,
    choiceA: { label: 'A', text: 'Je cherche un juste milieu.', style: 'Compromis' },
    choiceB: { label: 'B', text: 'Je défends ma position avec fermeté.', style: 'Compétition' },
  },
  {
    id: 13,
    choiceA: { label: 'A', text: 'Je coopère pour trouver la meilleure solution possible.', style: 'Collaboration' },
    choiceB: { label: 'B', text: 'Je m\'assure que mes besoins sont satisfaits.', style: 'Compétition' },
  },
  {
    id: 14,
    choiceA: { label: 'A', text: 'Je fais des concessions pour maintenir la paix.', style: 'Accommodement' },
    choiceB: { label: 'B', text: 'Je me bats pour mes convictions.', style: 'Compétition' },
  },
  {
    id: 15,
    choiceA: { label: 'A', text: 'Je recherche une solution mutuellement bénéfique.', style: 'Collaboration' },
    choiceB: { label: 'B', text: 'J\'évite d\'entrer dans le débat.', style: 'Évitement' },
  },
];

export const styleDescriptions: Record<ConflictStyle, { icon: string; color: string; description: string; strengths: string }> = {
  Compétition: {
    icon: '⚔️',
    color: 'from-red-500 to-orange-500',
    description: 'Vous avez tendance à défendre fermement vos positions et à chercher à "gagner" les conflits. Vous êtes assertif et orienté résultats.',
    strengths: 'Prise de décision rapide, leadership affirmé, protection des intérêts importants.',
  },
  Compromis: {
    icon: '🤝',
    color: 'from-amber-500 to-yellow-400',
    description: 'Vous cherchez des solutions intermédiaires qui satisfont partiellement toutes les parties. Vous êtes pragmatique et équilibré.',
    strengths: 'Résolution efficace, sens de l\'équité, facilité à trouver un terrain d\'entente.',
  },
  Évitement: {
    icon: '🌿',
    color: 'from-teal-500 to-green-400',
    description: 'Vous préférez éviter ou reporter les confrontations. Vous valorisez la paix et la tranquillité dans vos relations.',
    strengths: 'Préservation de l\'harmonie, gestion du stress, tactique utile pour les conflits mineurs.',
  },
  Accommodement: {
    icon: '💛',
    color: 'from-yellow-400 to-amber-300',
    description: 'Vous avez tendance à céder aux besoins des autres pour maintenir de bonnes relations. Vous êtes flexible et attentif aux autres.',
    strengths: 'Relations harmonieuses, générosité, capacité à désamorcer les tensions.',
  },
  Collaboration: {
    icon: '🌟',
    color: 'from-primary to-orange-400',
    description: 'Vous cherchez des solutions gagnant-gagnant qui satisfont pleinement toutes les parties. Vous êtes créatif et ouvert d\'esprit.',
    strengths: 'Solutions durables, renforcement des relations, engagement de toutes les parties.',
  },
};

export const ALL_STYLES: ConflictStyle[] = [
  'Compétition',
  'Compromis',
  'Évitement',
  'Accommodement',
  'Collaboration',
];
