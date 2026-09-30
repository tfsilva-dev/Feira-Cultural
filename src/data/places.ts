export type Place = {
  name: string
  location: string
  description: string
  image: string
  alt: string
  imageCredit: {
    author: string
    source: string
    license: string
    licenseUrl: string
  }
}

export const places: Place[] = [
  {
    name: 'Castelo de Neuschwanstein',
    location: 'Baviera',
    description:
      'Um dos castelos mais conhecidos da Alemanha. Cercado por montanhas, ele parece saído de um conto de fadas.',
    image: '/images/places/neuschwanstein.jpg',
    alt: 'Fotografia do Castelo de Neuschwanstein diante de uma montanha rochosa.',
    imageCredit: {
      author: 'Wilfredor',
      source: 'https://commons.wikimedia.org/wiki/File:Neuschwanstein_Castle_2024.jpg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  },
  {
    name: 'Portão de Brandemburgo',
    location: 'Berlim',
    description:
      'É um dos símbolos mais conhecidos do país e aparece em muitos momentos importantes da história da Alemanha.',
    image: '/images/places/brandenburg-gate.jpg',
    alt: 'Fotografia do Portão de Brandemburgo em Berlim, vista de frente.',
    imageCredit: {
      author: 'Thomas Wolf',
      source: 'https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
  },
  {
    name: 'Catedral de Colônia',
    location: 'Colônia',
    description:
      'Famosa por suas gigantes torres e pela arquitetura gótica, ela é um dos pontos mais marcantes da cidade.',
    image: '/images/places/cologne-cathedral.jpg',
    alt: 'Fotografia da Catedral de Colônia vista do outro lado do rio Reno.',
    imageCredit: {
      author: 'TeKappa',
      source: 'https://commons.wikimedia.org/wiki/File:K%C3%B6lner_Dom_vom_Rhein_aus_gesehen.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
  {
    name: 'Floresta Negra',
    location: 'Sul da Alemanha',
    description:
      'Região de florestas, trilhas, pequenas cidades e paisagens naturais encantadoras para explorar.',
    image: '/images/places/black-forest.jpg',
    alt: 'Fotografia de uma paisagem arborizada na Floresta Negra.',
    imageCredit: {
      author: 'Smilla Heckel',
      source: 'https://commons.wikimedia.org/wiki/File:Black_Forest_landscape_national_Parc.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
]
