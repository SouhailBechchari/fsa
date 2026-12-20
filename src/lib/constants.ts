export const WA_NUMBER = '212664853502'
export const WA_LINK = `https://wa.me/${WA_NUMBER}`
export const EMAIL = 's.lyoubiidrissi@gmail.com'
export const PHONE_DISPLAY = '06 64 85 35 02'
export const PHONE_TEL = '+212664853502'

export const ADDRESS_LINES = [
  'Capital Office Center',
  '7, Bd Abdelmoumen, Escalier 1',
  '7e étage, N° 138, Casablanca',
]
export const ADDRESS_NOTE = "À l'angle de la rue Arrachati, quartier Palmier."
export const MAPS_EMBED =
  'https://maps.google.com/maps?q=Capital%20Office%20Center%2C%207%20Boulevard%20Abdelmoumen%2C%2020250%20Casablanca&z=17&output=embed'
export const MAPS_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Capital%20Office%20Center%2C%207%20Boulevard%20Abdelmoumen%2C%2020250%20Casablanca'

export type ParcoursKey = 'delegue' | 'dermo' | 'indecis'

export const PARCOURS_LABELS: Record<ParcoursKey, string> = {
  delegue: 'Délégué médical',
  dermo: 'Dermoconseillère',
  indecis: 'Je ne sais pas encore',
}

export const FAQ_ITEMS = [
  {
    q: 'Quand commence la prochaine formation ?',
    a: "Les dates de démarrage vous sont envoyées avec le programme du parcours qui vous intéresse.",
  },
  {
    q: 'Combien coûte la formation ?',
    a: 'Le tarif dépend du parcours. Il vous est communiqué avec le programme détaillé.',
  },
  {
    q: 'Je travaille déjà : est-ce compatible ?',
    a: "Oui. Les horaires sont fixés avec chaque groupe, selon les disponibilités des participants. Vous les connaissez avant de vous inscrire.",
  },
  {
    q: "L'académie aide-t-elle à trouver un emploi ?",
    a: "Elle vous y prépare : CV, profil LinkedIn, entretiens et, pour les délégués médicaux, portfolio. Elle ne garantit pas d'emploi.",
  },
  {
    q: "Comment se passe l'inscription ?",
    a: [
      'Vous demandez le programme.',
      'Nous échangeons sur votre projet et vos disponibilités.',
      'Vous confirmez votre inscription et votre groupe.',
      'Vous recevez la date de démarrage de votre groupe.',
    ],
  },
]
