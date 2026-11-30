export type ResenhaPhoto = {
  src: string
  caption: string
}

export type Member = {
  name: string
  nicknames: string[]
  notes: string[]
  style: string
  photo: string | null
  gallery: ResenhaPhoto[]
  description: string
  quote: string
  placeholder: boolean
}

type MemberMeta = {
  name: string
  nicknames: string[]
  notes: string[]
  style: string
  folder: string
  description: string
  quote: string
  placeholder: boolean
}

const memberMeta: MemberMeta[] = [
  {
    name: 'Paulo',
    nicknames: ['PAULADA', 'ARANHA'],
    notes: ['PAULADA', 'ARANHA'],
    style: 'paulo',
    folder: 'paulo',
    description: 'Um pouco sobre Paulo ainda vem por aí.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Gustavo',
    nicknames: ['MOTOCA'],
    notes: ['VETERANO', 'RJ', 'MOTOCA'],
    style: 'gustavo',
    folder: 'gustavo',
    description: 'Um pouco sobre Gustavo ainda vem por aí.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Camilo',
    nicknames: ['BISTECA', 'ANDER'],
    notes: ['BISTECA', 'ANDER'],
    style: 'marina',
    folder: 'camilo',
    description: 'Bisteca ou Ander? Primeiro vocês vão ter que conhecer a figura.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Miguel',
    nicknames: ['BAHABAS', 'BABAS'],
    notes: ['BAHABAS', 'BABAS'],
    style: 'gege',
    folder: 'miguel',
    description: 'Bahabas, Babas... os apelidos já dão uma pista.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Gabriel',
    nicknames: ['KIRK', 'CHARLIE'],
    notes: ['KIRK', 'CHARLIE'],
    style: 'bea',
    folder: 'gabriel',
    description: 'Kirk ou Charlie? A apresentação está só começando.',
    quote: '',
    placeholder: false,
  },
]

const boasGlob = import.meta.glob('./assets/*/boas/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const zoadasGlob = import.meta.glob('./assets/*/zoadas/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const coletivasGlob = import.meta.glob('./assets/coletivas/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

function fileNameToCaption(path: string): string {
  const file = path.split('/').pop() || ''
  const name = file.replace(/\.[^.]+$/, '')
  return name
    .replace(/[_-]+/g, ' & ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
}

function photosInFolder(glob: Record<string, string>, prefix: string): ResenhaPhoto[] {
  return Object.keys(glob)
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((key) => ({ src: glob[key], caption: fileNameToCaption(key) }))
}

export const members: Member[] = memberMeta.map((meta) => {
  const boas = photosInFolder(boasGlob, `./assets/${meta.folder}/boas/`)
  const zoadas = photosInFolder(zoadasGlob, `./assets/${meta.folder}/zoadas/`)
  return {
    name: meta.name,
    nicknames: meta.nicknames,
    notes: meta.notes,
    style: meta.style,
    photo: boas[0]?.src ?? null,
    gallery: zoadas,
    description: meta.description,
    quote: meta.quote,
    placeholder: meta.placeholder,
  }
})

export const collectivePhotos: ResenhaPhoto[] = Object.keys(coletivasGlob)
  .sort()
  .map((key) => ({ src: coletivasGlob[key], caption: fileNameToCaption(key) }))
