function createFlagQuestion(flagCode, correctCountry, wrongCountries) {
  const options = [correctCountry, ...wrongCountries].sort(() => Math.random() - 0.5)
  return {
    flagCode,
    question: 'Jaka to flaga?',
    options,
    answer: correctCountry,
  }
}

const europeanFlags = [
  ['al', 'Albania', ['Andora', 'Armenia', 'Austria']],
  ['ad', 'Andora', ['Albania', 'Austria', 'Monako']],
  ['at', 'Austria', ['Szwajcaria', 'Polska', 'Węgry']],
  ['by', 'Białoruś', ['Rosja', 'Ukraina', 'Polska']],
  ['be', 'Belgia', ['Holandia', 'Francja', 'Niemcy']],
  ['ba', 'Bośnia i Hercegowina', ['Chorwacja', 'Serbia', 'Słowenia']],
  ['bg', 'Bułgaria', ['Rumunia', 'Grecja', 'Macedonia Północna']],
  ['hr', 'Chorwacja', ['Słowenia', 'Włochy', 'Serbia']],
  ['cy', 'Cypr', ['Grecja', 'Malta', 'Turcja']],
  ['cz', 'Czechy', ['Słowacja', 'Polska', 'Austria']],
  ['dk', 'Dania', ['Norwegia', 'Szwecja', 'Finlandia']],
  ['ee', 'Estonia', ['Finlandia', 'Łotwa', 'Litwa']],
  ['fi', 'Finlandia', ['Szwecja', 'Norwegia', 'Estonia']],
  ['fr', 'Francja', ['Holandia', 'Belgia', 'Włochy']],
  ['de', 'Niemcy', ['Belgia', 'Holandia', 'Austria']],
  ['gr', 'Grecja', ['Cypr', 'Turcja', 'Bułgaria']],
  ['hu', 'Węgry', ['Austria', 'Rumunia', 'Słowacja']],
  ['is', 'Islandia', ['Norwegia', 'Irlandia', 'Wielka Brytania']],
  ['ie', 'Irlandia', ['Włochy', 'Islandia', 'Francja']],
  ['it', 'Włochy', ['Irlandia', 'Francja', 'Hiszpania']],
  ['lv', 'Łotwa', ['Litwa', 'Estonia', 'Polska']],
  ['li', 'Liechtenstein', ['Szwajcaria', 'Austria', 'Monako']],
  ['lt', 'Litwa', ['Łotwa', 'Estonia', 'Polska']],
  ['lu', 'Luksemburg', ['Belgia', 'Holandia', 'Francja']],
  ['mt', 'Malta', ['Cypr', 'Włochy', 'Grecja']],
  ['md', 'Mołdawia', ['Rumunia', 'Ukraina', 'Bułgaria']],
  ['mc', 'Monako', ['Indonezja', 'Polska', 'Singapur']],
  ['me', 'Czarnogóra', ['Serbia', 'Chorwacja', 'Bośnia']],
  ['nl', 'Holandia', ['Luksemburg', 'Belgia', 'Francja']],
  ['mk', 'Macedonia Północna', ['Bułgaria', 'Grecja', 'Serbia']],
  ['no', 'Norwegia', ['Islandia', 'Szwecja', 'Dania']],
  ['pl', 'Polska', ['Indonezja', 'Monako', 'Austria']],
  ['pt', 'Portugalia', ['Hiszpania', 'Włochy', 'Grecja']],
  ['ro', 'Rumunia', ['Mołdawia', 'Bułgaria', 'Węgry']],
  ['ru', 'Rosja', ['Słowacja', 'Serbia', 'Holandia']],
  ['sm', 'San Marino', ['Włochy', 'Szwajcaria', 'Austria']],
  ['rs', 'Serbia', ['Chorwacja', 'Bośnia', 'Słowenia']],
  ['sk', 'Słowacja', ['Czechy', 'Polska', 'Węgry']],
  ['si', 'Słowenia', ['Chorwacja', 'Austria', 'Włochy']],
  ['es', 'Hiszpania', ['Portugalia', 'Włochy', 'Francja']],
  ['se', 'Szwecja', ['Norwegia', 'Finlandia', 'Dania']],
  ['ch', 'Szwajcaria', ['Austria', 'Polska', 'Indonezja']],
  ['ua', 'Ukraina', ['Polska', 'Rosja', 'Białoruś']],
  ['gb', 'Wielka Brytania', ['Australia', 'Nowa Zelandia', 'Irlandia']],
  ['va', 'Watykan', ['Włochy', 'Szwajcaria', 'Malta']],
]

export const europa = europeanFlags.map(([code, country, wrong]) =>
  createFlagQuestion(code, country, wrong)
)
