import 'server-only'

const dictionaries = {
  ar: () => import('@/dictionaries/ar.json').then((m) => m.default),
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
}

export const getDictionary = async (locale: string) => {
  return dictionaries[locale as keyof typeof dictionaries]()
}
