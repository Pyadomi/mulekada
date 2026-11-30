import pauloPhoto from './assets/paulo/boas/paulo.jpg'
import gustavoPhoto from './assets/gustavo/boas/gustavo.jpg'
import bistecaPhoto from './assets/camilo/boas/bisteca.jpg'
import miguelPhoto from './assets/miguel/boas/miguel.jpeg'
import charliePhoto from './assets/gabriel/boas/charlie.jpg'

import pauloBabasPaulada from './assets/paulo/zoadas/babas_paulada.jpeg'
import pauloPauloGustavo from './assets/paulo/zoadas/paulo_gustavo.JPG'

import gustavoGustavoCharlie from './assets/gustavo/zoadas/gustavo_charlie.jpeg'
import gustavoCamiloGustavo from './assets/gustavo/zoadas/camilo_gustavo.jpeg'
import gustavoPauloGustavo from './assets/gustavo/zoadas/paulo_gustavo.JPG'

import camiloCamiloGustavo from './assets/camilo/zoadas/camilo_gustavo.jpeg'

import miguelBabas1 from './assets/miguel/zoadas/babas1.jpeg'
import miguelBabas2 from './assets/miguel/zoadas/babas2.jpeg'
import miguelBabasPaulada from './assets/miguel/zoadas/babas_paulada.jpeg'

import gabrielCharlie from './assets/gabriel/zoadas/charlie.jpg'
import gabrielGustavoCharlie from './assets/gabriel/zoadas/gustavo_charlie.jpeg'

import editorialPortrait from './assets/coletivas/editorial-portrait.png'
import collectiveCamiloGustavo from './assets/coletivas/camilo_gustavo.jpeg'
import collectiveGustavoCharlie from './assets/coletivas/gustavo_charlie.jpeg'
import collectiveBabasPaulada from './assets/coletivas/babas_paulada.jpeg'
import collectivePauloGustavo from './assets/coletivas/paulo_gustavo.JPG'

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
  { src: collectiveCamiloGustavo, caption: 'CAMILO & GUSTAVO' },
  { src: collectiveGustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
  { src: collectiveBabasPaulada, caption: 'BABAS & PAULADA' },
  { src: collectivePauloGustavo, caption: 'PAULO & GUSTAVO' },
  { src: editorialPortrait, caption: 'REDACAO' },
  { src: miguelPhoto, caption: 'BABAS SOZINHO' },
  { src: gustavoPhoto, caption: 'O GUSTAVO' },
  { src: pauloPhoto, caption: 'O PAULO' },
  { src: bistecaPhoto, caption: 'O BISTECA' },
]

export const members: Member[] = [
  {
    name: 'Paulo',
    nicknames: ['PAULADA', 'ARANHA'],
    notes: ['PAULADA', 'ARANHA'],
    style: 'paulo',
    photo: pauloPhoto,
    gallery: [
      { src: pauloBabasPaulada, caption: 'BABAS & PAULADA' },
      { src: pauloPauloGustavo, caption: 'PAULO & GUSTAVO' },
    ],
    description: 'Um pouco sobre Paulo ainda vem por aí.',
    quote: '',
    placeholder: false,
  },
  {
    name: 'Gustavo',
    nicknames: ['MOTOCA'],
    notes: ['VETERANO', 'RJ', 'MOTOCA'],
    style: 'gustavo',
    photo: gustavoPhoto,
    gallery: [
      { src: gustavoGustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
      { src: gustavoCamiloGustavo, caption: 'CAMILO & GUSTAVO' },
      { src: gustavoPauloGustavo, caption: 'PAULO & GUSTAVO' },
    ],
    description: 'Um pouco sobre Gustavo ainda vem por aí.',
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
      { src: camiloCamiloGustavo, caption: 'CAMILO & GUSTAVO' },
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
      { src: miguelBabas1, caption: 'BABAS' },
      { src: miguelBabas2, caption: 'BABAS DE NOVO' },
      { src: miguelBabasPaulada, caption: 'BABAS & PAULADA' },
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
    photo: charliePhoto,
    gallery: [
      { src: gabrielCharlie, caption: 'CHARLIE' },
      { src: gabrielGustavoCharlie, caption: 'GUSTAVO & CHARLIE' },
    ],
    description: 'Kirk ou Charlie? A apresentação está só começando.',
    quote: '',
    placeholder: false,
  },
]
