import { grammar } from './grammar';
import { vocabulary } from './vocabulary';

export const englishData = {
  grammar: grammar,
  vocabulary: vocabulary,
  // idioms: idioms,
  all: [...grammar, ...vocabulary] // Mix wszystkich pytań z angielskiego
};