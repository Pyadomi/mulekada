import gustavoPhoto from './assets/gustavo.jpg'
import pauloPhoto from './assets/paulo.jpg'
import miguelPhoto from './assets/miguel.jpeg'
import bistecaPhoto from './assets/bisteca.jpg'
import gustavoCharlie from './assets/gustavo$charlie.jpeg'
import camiloGustavo from './assets/camilo&gustavo.jpeg'
import babasPaulada from './assets/babas&paulada$r.jpeg'
import babas1 from './assets/babas1.jpeg'
import babas2 from './assets/babas2.jpeg'
import pauloGustavo from './assets/pauo&gustavo.JPG'
import editorialPortrait from './assets/editorial-portrait.png'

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

export const collectivePhotos: ResenhaPhoto[] = [
  { src: camiloGustavo, caption: 'CAMILO & GUSTAVO' },
  { src: gustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
  { src: babasPaulada, caption: 'BABAS & PAULADA' },
  { src: pauloGustavo, caption: 'PAULO & GUSTAVO' },
  { src: editorialPortrait, caption: 'REDACAO' },
  { src: miguelPhoto, caption: 'BABAS SOZINHO' },
  { src: gustavoPhoto, caption: 'O GUSTAVO' },
  { src: pauloPhoto, caption: 'O PAULO' },
  { src: bistecaPhoto, caption: 'O BISTECA' },
]

export const members: Member[] = [
  {
    name: 'Gustavo',
    nicknames: ['MOTOCA'],
    notes: ['VETERANO', 'RJ', 'MOTOCA'],
    style: 'gustavo',
    photo: gustavoPhoto,
    gallery: [
      { src: gustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
      { src: camiloGustavo, caption: 'CAMILO & GUSTAVO' },
      { src: pauloGustavo, caption: 'PAULO & GUSTAVO' },
    ],
    description: 'Um pouco sobre Gustavo ainda vem por aí.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Paulo',
    nicknames: ['PAULADA', 'ARANHA'],
    notes: ['PAULADA', 'ARANHA'],
    style: 'paulo',
    photo: pauloPhoto,
    gallery: [
      { src: babasPaulada, caption: 'BABAS & PAULADA' },
      { src: pauloGustavo, caption: 'PAULO & GUSTAVO' },
    ],
    description: 'Um pouco sobre Paulo ainda vem por aí.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Camilo',
    nicknames: ['BISTECA', 'ANDER'],
    notes: ['BISTECA', 'ANDER'],
    style: 'marina',
    photo: bistecaPhoto,
    gallery: [
      { src: camiloGustavo, caption: 'CAMILO & GUSTAVO' },
    ],
    description: 'Bisteca ou Ander? Primeiro vocês vão ter que conhecer a figura.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Miguel',
    nicknames: ['BAHABAS', 'BABAS'],
    notes: ['BAHABAS', 'BABAS'],
    style: 'gege',
    photo: miguelPhoto,
    gallery: [
      { src: babas1, caption: 'BABAS' },
      { src: babas2, caption: 'BABAS DE NOVO' },
      { src: babasPaulada, caption: 'BABAS & PAULADA' },
    ],
    description: 'Bahabas, Babas... os apelidos já dão uma pista.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Gabriel',
    nicknames: ['KIRK', 'CHARLIE'],
    notes: ['KIRK', 'CHARLIE'],
    style: 'bea',
    photo: null,
    gallery: [
      { src: gustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
    ],
    description: 'Kirk ou Charlie? A apresentação está só começando.',
    quote: '',
    placeholder: false,
  },
  {
    name: '---',
    nicknames: [],
    notes: ['NOVO VETERANO'],
    style: 'victor',
    photo: null,
    gallery: [],
    description: '---.',
    quote: '',
    placeholder: true,
  },
  {
    name: '---',
    nicknames: [],
    notes: ['NOVO VETERANO'],
    style: 'amanda',
    photo: null,
    gallery: [],
    description: '---.',
    quote: '',
    placeholder: true,
  },
]
