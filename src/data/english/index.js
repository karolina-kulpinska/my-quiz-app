import { grammar } from './grammar';
import { vocabulary } from './vocabulary';

export const englishData = {
  grammar: grammar,
  vocabulary: vocabulary,
  all: [...grammar, ...vocabulary]
};