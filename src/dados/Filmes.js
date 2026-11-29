export const FilmesPorCategoria = {
  Action: [
    'tt0468569',
    'tt0103064',
    'tt1392190',
    'tt0095016',
    'tt2911666',
    'tt0172495',
  ],
  Adventure: [
    'tt0167260',
    'tt0107290',
    'tt0088763',
    'tt0082971',
    'tt0325980',
    'tt0076759',
  ],
  Comedy: [
    'tt0107048',
    'tt2278388',
    'tt0099785',
    'tt0829482',
    'tt0114709',
    'tt0118715',
  ],
  Drama: [
    'tt0111161',
    'tt0068646',
    'tt0109830',
    'tt0108052',
    'tt0137523',
    'tt6751668',
  ],
  Horror: [
    'tt0081505',
    'tt5052448',
    'tt0070047',
    'tt0077651',
    'tt7784604',
    'tt1457767',
  ],
  'Sci-Fi': [
    'tt1375666',
    'tt0816692',
    'tt0133093',
    'tt2543164',
    'tt1856101',
    'tt0062622',
  ],
};

const OutrosFilmesDestaque = [
  'tt0120338',
  'tt0080684',
  'tt0110912',
  'tt0099685',
];

export const IdsImdbDestaque = [
  ...new Set([
    ...Object.values(FilmesPorCategoria).flat(),
    ...OutrosFilmesDestaque,
  ]),
];
